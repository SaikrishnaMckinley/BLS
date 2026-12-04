"""Extract every embedded raster image from the Bulletin PDF.

Usage:
    python scripts/extract-pdf-assets/extract_raw.py <pdf> <out_dir>

Writes lossless PNGs named p{page}-x{xref}.png plus raw-index.json describing
the page, placement rectangle and native pixel dimensions of each image.
Soft masks (cut-out portraits) are preserved as alpha; CMYK/indexed images are
converted to sRGB.
"""

import json
import os
import sys

import pymupdf


def to_rgb(pix: pymupdf.Pixmap) -> pymupdf.Pixmap:
    if pix.colorspace and pix.colorspace.n not in (1, 3):
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    return pix


def main(pdf_path: str, out_dir: str) -> None:
    os.makedirs(out_dir, exist_ok=True)
    doc = pymupdf.open(pdf_path)
    index = []
    seen = set()
    for page in doc:
        page_no = page.number + 1
        for img in page.get_images(full=True):
            xref, smask = img[0], img[1]
            if xref in seen:
                continue
            seen.add(xref)
            base = to_rgb(pymupdf.Pixmap(doc, xref))
            has_alpha = False
            if smask:
                mask = pymupdf.Pixmap(doc, smask)
                if mask.width == base.width and mask.height == base.height:
                    if base.alpha:
                        base = pymupdf.Pixmap(base, 0)
                    base = pymupdf.Pixmap(base, mask)
                    has_alpha = True
            name = f"p{page_no:02d}-x{xref}.png"
            base.save(os.path.join(out_dir, name))
            rects = page.get_image_rects(xref)
            index.append(
                {
                    "file": name,
                    "page": page_no,
                    "xref": xref,
                    "width": base.width,
                    "height": base.height,
                    "alpha": has_alpha,
                    "rects": [[round(v) for v in (r.x0, r.y0, r.x1, r.y1)] for r in rects],
                }
            )
    with open(os.path.join(out_dir, "raw-index.json"), "w") as fh:
        json.dump(index, fh, indent=2)
    print(f"Extracted {len(index)} images from {doc.page_count} pages -> {out_dir}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
