"""Curate raw Bulletin extractions + official BLS imagery into web-ready assets.

Usage:
    python scripts/optimize-images/curate.py <raw_dir> <official_dir> <repo_root>

- Writes optimized originals to apps/web/public/images/<group>/<category>/<slug>.(jpg|png)
- Hero-critical images (upscale=True) are interpolated 2x with Lanczos + light
  unsharp mask so they stay crisp on retina displays. No generative upscaling.
- Emits packages/database/src/seed/data/media-manifest.json consumed by the seed
  script (width, height, alt, caption, credit, blur placeholder, provenance).
"""

import base64
import io
import json
import os
import sys

from PIL import Image, ImageFilter, ImageOps

BULLETIN = "BLSA Bulletin, Fall 2026"
BULLETIN_CREDIT = "Photography: Drea Catalano / Leah O’Brien for the BLSA Bulletin"

# (raw file, category, slug, alt, caption, placement, upscale, extra)
B = [
    ("p01-x859", "cover", "fall-2026-cover", "Class II student Brian Xu ’28 leaning into a Physics I experiment, his face lit by the work in front of him.", "On the cover: Class II student Brian Xu ’28, finding answers in Physics I in September.", "Homepage hero, Bulletin cover", True, {}),
    ("p02-x10", "campus", "arched-doorway", "A carved wooden double door beneath a stone arch and an iron lantern.", None, "BLS page heritage band, Bulletin contents", True, {}),
    ("p03-x28", "alumni", "paul-mockapetris-landscape", "Paul Mockapetris ’66 smiling, chin resting on his hand.", None, "Story cards", False, {}),
    ("p03-x30", "alumni", "sinnott-father-daughter-landscape", "William F. Sinnott ’75 in academic regalia beside his daughter, Marine Corps Lt. Col. Shawna Sinnott ’06, in dress uniform.", None, "Story cards", False, {}),
    ("p04-x73", "editorial", "founder-benjamin-franklin", "Engraved portrait of Benjamin Franklin, rendered in deep purple duotone.", "Ben Franklin, entered 1714.", "Heritage section", False, {}),
    ("p04-x77", "editorial", "founder-john-hancock", "Engraved portrait of John Hancock, rendered in deep purple duotone.", "John Hancock, entered 1750.", "Heritage section", False, {}),
    ("p04-x65", "editorial", "founder-samuel-adams", "Engraved portrait of Samuel Adams, rendered in deep purple duotone.", "Samuel Adams, entered 1729.", "Heritage section", False, {}),
    ("p04-x81", "editorial", "founder-robert-treat-paine", "Engraved portrait of Robert Treat Paine, rendered in deep purple duotone.", "Robert Treat Paine, entered 1738.", "Heritage section", False, {}),
    ("p04-x69", "editorial", "founder-william-hooper", "Engraved portrait of William Hooper, rendered in deep purple duotone.", "William Hooper, entered 1749.", "Heritage section", False, {}),
    ("p05-x92", "leadership", "gallagher-and-kelly", "Head of School Jason P. Gallagher ’91 and BLSA President Peter G. Kelly ’83 standing together in a Boston Latin School corridor.", "Jason P. Gallagher ’91, P’18,’21, Head of School, and Peter G. Kelly ’83, BLSA President.", "BLSA leadership, Bulletin letter", False, {}),
    ("p06-x114", "alumni", "paul-mockapetris-portrait", "Portrait of Paul Mockapetris ’66 in a blue shirt against a deep blue background.", "Paul V. Mockapetris ’66, inventor of the Domain Name System.", "Article hero", True, {}),
    ("p07-x133", "alumni", "paul-mockapetris-1966", "Black-and-white yearbook portrait of a teenage Paul Mockapetris in jacket and tie.", "Mockapetris in 1966.", "Article inline", True, {}),
    ("p08-x176", "alumni", "paul-mockapetris-rome-1996", "Paul Mockapetris standing beside a sculpture in a museum gallery.", "Rome, 1996.", "Article gallery", True, {}),
    ("p08-x178", "editorial", "dns-rfc-family-tree", "A presentation slide charting the family tree of DNS RFC documents over time.", "Slide from Mockapetris’ presentation about DNS.", "Article inline", True, {}),
    ("p08-x180", "alumni", "paul-mockapetris-honoris-causa", "Paul Mockapetris in academic robes and a medallion.", "Receiving a Doctor Honoris Causa at Miguel Hernández University.", "Article gallery", True, {}),
    ("p09-x210", "alumni", "paul-mockapetris-seated", "Paul Mockapetris seated, hand to chin, in a dark T-shirt.", None, "Article inline", True, {}),
    ("p10-x236", "alumni", "mekuria-grillo-family", "Saamra Mekuria-Grillo ’98 with her husband and two sons on a lawn in front of a brick house.", "Mekuria-Grillo with husband Brandon and children (from left) Myles and Cassius.", "Article hero", True, {}),
    ("p11-x247", "alumni", "mekuria-grillo-portrait", "Black-and-white portrait of Saamra Mekuria-Grillo ’98, arms crossed, smiling against a brick wall.", "Saamra Mekuria-Grillo ’98.", "Story card, article inline", False, {}),
    ("p12-x255", "alumni", "mekuria-grillo-ted", "Saamra Mekuria-Grillo on stage with arms raised beside large red TED letters.", "Mekuria-Grillo at her February 2024 TED talk, “Yes, you can be an entrepreneur too.”", "Article inline", False, {}),
    ("p13-x264", "students", "physics-classroom-osowiecki", "Aaron Osowiecki leans in to talk with students working at laptops in a physics classroom.", "Osowiecki energizing his students with questions.", "Faculty story hero", False, {}),
    ("p14-x270", "students", "physics-class-discussion", "Students in a Boston Latin School physics class discuss a problem at their desks.", None, "Article inline", False, {}),
    ("p14-x268", "students", "physics-class-southwick", "Jesse Southwick at the front of a physics classroom as students look on.", "Southwick setting the context for the next experiment.", "Article inline", False, {}),
    ("p15-x274", "students", "physics-students-laptops", "Physics students collaborating around laptops.", None, "Article inline", False, {}),
    ("p15-x276", "students", "physics-measuring-speed", "A student kneels on a school corridor floor, measuring distance with a tape for a speed experiment.", None, "BLS academics, article inline", False, {}),
    ("p15-x278", "editorial", "physics-toy-truck", "A small toy truck on a lab bench, ready for a motion experiment.", None, "Article inline", False, {}),
    ("p17-x363", "alumni", "harriell-with-students", "Kysha Harriell ’91 with athletic training students in front of a red Athletic Training sign.", "Harriell with her students.", "Article hero", False, {}),
    ("p18-x367", "alumni", "harriell-panel-vilma", "Kysha Harriell seated on a panel beside former NFL player Jonathan Vilma.", "Harriell on a panel with Super Bowl champion, three-time Pro Bowler, and Fox NFL analyst Jonathan Vilma.", "Article inline", False, {}),
    ("p19-x371", "alumni", "harriell-with-daughter", "Kysha Harriell smiling beside her daughter, who wears a Howard sweatshirt.", "With daughter Viera Mayo Harriell.", "Article inline", False, {}),
    ("p20-x401", "alumni", "bieta-andemariam", "Portrait of Bieta Andemariam ’04 wearing sunglasses outdoors.", "Bieta Andemariam ’04, human rights lawyer in Kenya.", "Alumni abroad", False, {}),
    ("p20-x397", "alumni", "kevin-dwyer", "Portrait of Kevin Dwyer ’78 in glasses and a bow tie.", "Kevin Dwyer ’78, Belgium.", "Alumni abroad", False, {}),
    ("p20-x399", "alumni", "christina-donald", "Christina Donald ’87 standing on a rocky shoreline.", "Christina Donald ’87, Scotland.", "Alumni abroad", False, {}),
    ("p21-x426", "alumni", "aparna-majmudar", "Portrait of Aparna Majmudar ’99 outdoors in a red cap.", "Aparna Majmudar ’99, Denmark.", "Alumni abroad", False, {}),
    ("p21-x424", "alumni", "john-davidhazy", "John Davidhazy ’61 in formal dress alongside a companion.", "John Davidhazy ’61, Hungary.", "Alumni abroad", False, {}),
    ("p21-x422", "alumni", "ronald-ellis", "Ronald Ellis ’70 speaking at a lectern.", "Ronald Ellis ’70, Jerusalem.", "Alumni abroad", False, {}),
    ("p21-x420", "alumni", "ellen-lee", "Ellen Lee ’12 smiling in an aircraft cockpit wearing a pilot’s cap.", "Ellen Lee ’12, Hong Kong.", "Alumni abroad", False, {}),
    ("p22-x437", "students", "clough-center-conversation", "Afra Nanjiba ’27 in conversation with benefactors Charles Clough ’60 and Robert Fallon ’65.", "Afra Nanjiba discusses the trip with the benefactors who made the experience possible, Charles Clough ’60 and Robert Fallon ’65.", "Giving impact, article inline", False, {}),
    ("p23-x441", "students", "clough-center-group", "Benefactors, faculty, and students seated together in a Latin School room to talk about their travels.", "Robert “Ro” Fallon ’65, José Mari Antonio ’27, Shivani Beepath ’29, Thomas Kennelly, Charles “Chuck” Clough ’60, and Afra Nanjiba ’27 at Latin School.", "Giving impact hero, article hero", True, {}),
    ("p24-x445", "students", "clough-center-dialogue", "An alumnus and a student in conversation across a table at Boston Latin School.", None, "Article inline", True, {}),
    ("p25-x449", "students", "global-travel-friends", "Three smiling travelers pose together outdoors.", None, "Article inline", False, {}),
    ("p26-x456", "alumni", "deepak-bhatt-library", "Dr. Deepak L. Bhatt ’85 in a blue suit, standing in a library and leaning on a bookshelf.", "Dr. Deepak L. Bhatt ’85.", "Article hero, homepage feature", True, {}),
    ("p27-x472", "campus", "library-stacks", "Warm light across rows of library bookshelves.", None, "Texture / background", True, {}),
    ("p27-x474", "alumni", "deepak-bhatt-white-coat", "Dr. Deepak Bhatt in a white coat with a stethoscope.", None, "Article inline", False, {}),
    ("p28-x479", "alumni", "deepak-bhatt-colleagues", "Dr. Deepak Bhatt standing with two colleagues.", "Bhatt with colleagues.", "Article inline", False, {}),
    ("p28-x481", "alumni", "deepak-bhatt-standing", "Dr. Deepak Bhatt standing in a library in a blue suit.", None, "Story card", False, {}),
    ("p28-x483", "alumni", "bhatt-family-liber-actorum", "A woman and a teenager reading a yearbook together at a library table.", "Wife Shanthala and son Raj reading the 1985 Liber Actorum while visiting BLS.", "Article inline", False, {}),
    ("p30-x520", "students", "stefan-fontin-portrait", "Stefan Fontin ’27 seated on purple gym bleachers holding a basketball.", "Stefan Fontin ’27.", "Article hero, BLS student life", True, {}),
    ("p31-x524", "students", "stefan-fontin-court", "Stefan Fontin dribbling a basketball across the purple and gold gym floor.", None, "BLS athletics", True, {}),
    ("p32-x536", "alumni", "sinnott-harvard-graduation", "Shawna Sinnott in graduation regalia between her parents.", "Graduating from Harvard University with parents Sharon and Bill.", "Article inline", False, {}),
    ("p32-x538", "alumni", "sinnott-father-daughter", "Retired Col. William F. Sinnott ’75 and Lt. Col. Shawna Sinnott ’06 in Marine Corps dress uniforms.", "Retired Marine Corps Reserve Col. William F. Sinnott ’75 and his daughter, Marine Corps Lt. Col. Shawna Sinnott ’06.", "Article hero", False, {}),
    ("p33-x543", "alumni", "sinnott-farish-jenkins", "Shawna Sinnott in uniform beside Professor Farish Jenkins in academic robes.", "Sinnott with Professor Farish Jenkins.", "Article inline", False, {}),
    ("p34-x563", "alumni", "sinnott-harvard-stadium", "Shawna Sinnott and Alex Spisak in wedding attire on the field at Harvard Stadium.", "Sinnott with husband Alex Spisak on the field at Harvard Stadium.", "Article inline", False, {}),
    ("p35-x582", "alumni", "sinnott-family-beach", "Shawna Sinnott’s family walking together along a beach at sunset.", "Sinnott with her family.", "Article inline", True, {"credit": "Meredith Abernathy / Beach Photo"}),
    ("p36-x591", "events", "reunion-weekend-celebration", "A crowded room of alumni dancing and celebrating at Reunion Weekend.", "A Weekend of Returns: alumni reconnect at Reunion Weekend.", "Events hero, homepage events", True, {}),
    ("p36-x589", "events", "reunion-weekend-friends", "Alumni friends smiling together at a reunion reception.", None, "Event gallery", False, {}),
    ("p36-x593", "events", "reunion-weekend-reception", "Alumni gathered in conversation at an evening reunion reception.", None, "Event gallery", False, {}),
    ("p36-x595", "events", "reunion-weekend-luncheon", "Alumni seated at tables during a reunion luncheon.", None, "Event gallery", False, {}),
    ("p36-x597", "events", "reunion-weekend-class-photo", "A reunion class lined up for a group photograph in a school hall.", None, "Event gallery", False, {}),
    ("p36-x599", "events", "reunion-weekend-50-years-of-women", "A large group of alumnae gathered for a group photograph.", "Celebrating 50 years of women graduates at BLS.", "Event gallery, BLSA history", False, {}),
    ("p37-x603", "events", "reunion-weekend-audience", "An audience of alumni applauding during a reunion program.", None, "Event gallery", False, {}),
    ("p37-x605", "events", "reunion-weekend-pair", "Two alumni smiling together at a reunion event.", None, "Event gallery", False, {}),
    ("p37-x607", "events", "reunion-weekend-cheer", "A reunion class cheering with arms raised for a group photo.", None, "Events feature", True, {}),
    ("p37-x609", "events", "reunion-weekend-greeting", "Two alumni greeting each other warmly at a reunion reception.", None, "Event gallery", False, {}),
    ("p37-x611", "events", "reunion-weekend-saxophone", "A student performs on saxophone during a reunion program.", None, "Event gallery, arts", False, {}),
    ("p37-x613", "events", "reunion-weekend-tables", "Alumni seated at a luncheon table sharing stories.", None, "Event gallery", False, {}),
    ("p37-x615", "events", "reunion-weekend-group", "A large reunion group gathered in a function room.", None, "Event gallery", False, {}),
    ("p38-x623", "leadership", "jack-owens", "Portrait of Jack Owens ’03 in a purple Latin athletics polo shirt.", "Jack Owens ’03, Leven ’55 Director of Athletics.", "BLS athletics, article", False, {}),
    ("p39-x635", "faculty", "koriana-lewis-bradford", "Duotone portrait of educator Koriana Lewis Bradford ’02.", "Koriana Lewis Bradford ’02, P’28,’30.", "What They Passed On", False, {}),
    ("p39-x643", "faculty", "rachel-kelly", "Duotone portrait of educator Rachel Kelly ’13.", "Rachel Kelly ’13.", "What They Passed On", False, {}),
    ("p39-x639", "faculty", "samson-luu", "Duotone portrait of educator Samson Luu ’07.", "Samson Luu ’07.", "What They Passed On", False, {}),
    ("p39-x647", "faculty", "alyssa-sarkis-cronin", "Duotone portrait of educator Alyssa (Sarkis) Cronin ’10.", "Alyssa (Sarkis) Cronin ’10.", "What They Passed On", False, {}),
    ("p39-x651", "faculty", "sherry-lewis-da-ponte", "Duotone portrait of educator Sherry Lewis-da Ponte ’88.", "Sherry Lewis-da Ponte ’88.", "What They Passed On", False, {}),
    ("p39-x655", "faculty", "ellen-moy-maneikis", "Duotone portrait of educator Ellen Moy-Maneikis ’78.", "Ellen Moy-Maneikis ’78, P’03,’05,’07.", "What They Passed On", False, {}),
    ("p40-x662", "students", "maxx-rainey-pierre-physics", "Physics student Maxx Rainey Pierre ’29 focused on a laptop in class.", "Physics student Maxx Rainey Pierre ’29.", "BLS hero, Bulletin back cover", True, {}),
]

# Official BLS/BLSA website imagery (bls.org), small set used for brand + heritage.
O = [
    ("cupola.png", "brand", "blsa-cupola-shield", "The Boston Latin School Association cupola shield, dated 1635.", None, "Logo source", False, {"source": "events.bls.org (Almabase meta icon)", "keep_png": True}),
    ("bls-seal.jpg", "brand", "bls-seal", "The historic Boston Latin School seal: Schola Latina Bostoniensis, founded 1635.", None, "Footer, heritage", False, {"source": "bls.org/pics/bls-seal.jpg"}),
    ("bls1.jpg", "heritage", "first-latin-school-1635", "Engraving of the first Latin School on the north side of School Street, 1635.", "The first Latin School, north side of School Street, 1635.", "Heritage timeline", False, {"source": "bls.org History page"}),
    ("bls3.jpg", "heritage", "school-street-1748", "Engraving of the Public Latin School building on the south side of School Street, 1748–1812.", "Public Latin School building, School Street (south side), 1748–1812.", "Heritage timeline", False, {"source": "bls.org History page"}),
    ("_BLSA_twitter_banner_image.JPG", "community", "blsa-community-gathering", "A group of BLSA alumni and honorees standing together in a historic hall.", None, "BLSA community", False, {"source": "bls.org About BLSA page"}),
]


def blur_data_url(img: Image.Image) -> str:
    small = img.convert("RGB").copy()
    small.thumbnail((16, 16))
    buf = io.BytesIO()
    small.save(buf, "WEBP", quality=40)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def process(src_path, out_dir, rel_dir, category, slug, alt, caption, placement, upscale, extra, provenance):
    img = Image.open(src_path)
    img = ImageOps.exif_transpose(img)
    has_alpha = img.mode in ("RGBA", "LA") or extra.get("keep_png")
    if has_alpha:
        img = img.convert("RGBA")
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
    else:
        img = img.convert("RGB")
    native = img.size
    if upscale:
        img = img.resize((img.width * 2, img.height * 2), Image.Resampling.LANCZOS)
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=2))
    os.makedirs(os.path.join(out_dir, category), exist_ok=True)
    ext = "png" if has_alpha else "jpg"
    rel = f"{rel_dir}/{category}/{slug}.{ext}"
    dest = os.path.join(out_dir, category, f"{slug}.{ext}")
    if has_alpha:
        img.save(dest, "PNG", optimize=True)
    else:
        img.save(dest, "JPEG", quality=88, optimize=True, progressive=True, subsampling=0)
    return {
        "slug": f"{category}-{slug}" if category in ("brand", "heritage", "community") else slug,
        "path": "/" + rel,
        "category": category,
        "width": img.width,
        "height": img.height,
        "nativeWidth": native[0],
        "nativeHeight": native[1],
        "upscaled": bool(upscale),
        "mimeType": "image/png" if has_alpha else "image/jpeg",
        "alt": alt,
        "caption": caption,
        "credit": extra.get("credit", BULLETIN_CREDIT if provenance["kind"] == "bulletin" else "Boston Latin School Association"),
        "placement": placement,
        "blurDataUrl": blur_data_url(img),
        "provenance": provenance,
    }


def main(raw_dir, official_dir, root):
    public = os.path.join(root, "apps/web/public/images")
    manifest = []
    raw_index = {r["file"][:-4]: r for r in json.load(open(os.path.join(raw_dir, "raw-index.json")))}
    for f, cat, slug, alt, cap, place, up, extra in B:
        meta = raw_index[f]
        prov = {"kind": "bulletin", "source": BULLETIN, "page": meta["page"], "xref": meta["xref"]}
        manifest.append(process(os.path.join(raw_dir, f + ".png"), os.path.join(public, "bulletin"), "images/bulletin", cat, slug, alt, cap, place, up, extra, prov))
    for f, cat, slug, alt, cap, place, up, extra in O:
        prov = {"kind": "official", "source": extra["source"]}
        manifest.append(process(os.path.join(official_dir, f), os.path.join(public, "official"), "images/official", cat, slug, alt, cap, place, up, extra, prov))
    out = os.path.join(root, "packages/database/src/seed/data/media-manifest.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(manifest, open(out, "w"), indent=2, ensure_ascii=False)
    print(f"Wrote {len(manifest)} assets -> {out}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
