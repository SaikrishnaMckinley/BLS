import { links } from "@blsa/config";
import type { BlsContent, BlsaContent, GivingContent, HomeContent, StoreContent } from "@blsa/types";

/**
 * Institutional copy for the five managed pages. Facts are drawn from bls.org,
 * the Impact of Giving page, and the Fall 2026 Bulletin (docs/CONTENT-SOURCES.md).
 */

export const home: HomeContent = {
  hero: {
    eyebrow: "Boston Latin School Association · Est. 1844",
    title: "Where Tradition Inspires What Comes Next.",
    lede: "Nearly four centuries of learning, leadership, and community. A legacy that continues through every generation of Boston Latin School.",
    media: "fall-2026-cover",
    primaryCta: { label: "Discover Boston Latin School", href: "/bls" },
    secondaryCta: { label: "Explore the BLSA Community", href: "/blsa" },
  },
  mission: {
    title: "BLS Mission",
    statement:
      "Boston Latin School seeks to ground its students in a contemporary classical education as preparation for successful college studies, responsible and engaged citizenship, and a rewarding life.",
    media: "bls-fenway-building",
  },
  intro: {
    eyebrow: "Sumus Primi · We Are First",
    title: "America’s first public school, still asking better questions.",
    body: [
      "Boston Latin School was founded on April 23, 1635, by the Town of Boston — more than a year before Harvard College. For nearly four centuries it has grounded students in a contemporary classical education as preparation for college, engaged citizenship, and a rewarding life.",
      "Today, an economically and culturally diverse community of students in grades 7 through 12 reads Homer and Caesar, builds physics curricula from their own predictions, declaims in the Assembly Hall, competes on the field, and carries those habits of mind into every corner of the world.",
    ],
    stats: [
      { value: "1635", label: "Founded", detail: "The oldest school in America" },
      { value: "5", label: "Signers of the Declaration", detail: "Hancock, Adams, Franklin, Paine, Hooper" },
      { value: "59", label: "Athletic teams", detail: "Across 30 sports" },
      { value: "~20,000", label: "Living alumni", detail: "Around the globe" },
    ],
    media: ["arched-doorway", "physics-measuring-speed"],
  },
  stories: {
    eyebrow: "Minds in Motion",
    title: "Stories of curiosity, from the classroom to the world.",
    lede: "How the curiosity sparked at BLS shapes where we go, what we discover, and who we become.",
  },
  community: {
    eyebrow: "The Boston Latin School Association",
    title: "A lifelong community, united in support of our school and one another.",
    body: "Formed in 1844 to raise funds for the school library, the BLSA remains the connection between generations of Latin School graduates and the students and faculty of today — through reunions, publications, volunteerism, advocacy, and philanthropy.",
    pillars: [
      { title: "Alumni", body: "Roughly 20,000 living graduates, from the 1940s to the present, reconnecting through reunions, regional gatherings, and the Bulletin." },
      { title: "Families", body: "Parents of current students and of alumni, building community and championing the role of philanthropy in the school’s success." },
      { title: "Faculty", body: "Educators — many of them graduates themselves — who pass on what was passed to them." },
      { title: "Friends", body: "Supporters of America’s first public school who believe in its mission and its students." },
    ],
    media: "community-blsa-community-gathering",
    quote: {
      text: "Intellectual confidence does not come from believing we know everything; it comes from trusting that we know how to learn.",
      attribution: "Jason P. Gallagher ’91, Head of School, and Peter G. Kelly ’83, BLSA President",
    },
  },
  impact: {
    eyebrow: "Impact of Giving",
    title: "Investing in the Next Generation.",
    lede: "As a private, nonprofit 501(c)(3), the BLSA supports the vision of the Latin School administration and the educational journey of every current student through private philanthropy.",
    areas: [
      { title: "9+ Key Roles", body: "Including the Leven Director of Athletics, the Director of the Schawbel College Resource Center, and the Viterbi Director of Technology." },
      { title: "Athletics", body: "35 varsity and sub-varsity coaches, transportation, equipment, uniforms, and an upgraded Roche Gymnasium." },
      { title: "Arts", body: "After-school arts instructors, musical instruments, music licensing, theater set design, and travel to competitions." },
      { title: "Technology", body: "Chromebooks, projectors, computers, video cameras, microphones, and a 3D printer." },
      { title: "Fellowships", body: "Ward, Miller, Babbitt, Topol, Seevak, and Deitch fellowships in public service, human rights, peace, and leadership." },
      { title: "Student Support", body: "Saturday Success School, the Wolfpack After-School Program, the Cogan Language Lab, and the Keefe Library." },
    ],
    cta: { label: "Make an Impact", href: "/giving#give" },
    media: "clough-center-group",
  },
  events: {
    eyebrow: "Upcoming Events",
    title: "Come home to Latin School — wherever you are.",
    lede: "Reunions, receptions, and gatherings that bring the BLS community together across classes, cities, and generations.",
  },
  bulletin: {
    eyebrow: "The Digital Edition",
    title: "The BLSA Bulletin",
    lede: "Stories of curiosity, achievement, leadership, and the enduring Boston Latin School community.",
  },
  store: {
    eyebrow: "Official School Store",
    title: "Wear the purple and gold.",
    lede: "The Boston Latin School Store is the only authorized seller of BLS spirit wear and logo products — and 100% of profits benefit students and the school.",
    cta: { label: "Visit the School Store", href: "/school-store" },
    categories: ["Sweatshirts", "Shirts", "Hats & Scarves", "Bottles & Mugs", "Holiday Ornaments", "Diploma Frames"],
  },
};

export const bls: BlsContent = {
  hero: {
    eyebrow: "Boston Latin School · Founded 1635",
    title: "The oldest school in America has never stopped asking what comes next.",
    lede: "A six-year, college-preparatory public school in Boston’s Fenway, providing a rigorous academic program in the classical tradition — and fostering the pursuit of excellence in every student.",
    media: "maxx-rainey-pierre-physics",
    primaryCta: { label: "Visit BLS", href: links.visitBls, external: true },
    secondaryCta: { label: "Read the history", href: "#heritage" },
  },
  introduction: {
    eyebrow: "The School",
    title: "A contemporary classical education.",
    body: [
      "Boston Latin School serves an economically and culturally diverse population of students in grades 7 to 12. It provides the groundwork for full participation in our economy and society, preparing students to be productive citizens in a democracy and responsible adults with an awareness of global issues.",
      "Recognizing the development of the whole person — the intellect, the body, and the spirit — Boston Latin School combines the contemporary with the traditional. Languages, literature, art, music, history, and ancient and modern cultures sit alongside mathematics, science, and computer and information sciences.",
    ],
    mission:
      "Boston Latin School seeks to ground its students in a contemporary classical education as preparation for successful college studies, responsible and engaged citizenship, and a rewarding life.",
    stats: [
      { value: "Grades 7–12", label: "Six-year program" },
      { value: "2,400+", label: "Students" },
      { value: "~70%", label: "Participate in the arts" },
      { value: "59 teams", label: "Across 30 sports" },
    ],
  },
  heritage: {
    eyebrow: "History & Heritage",
    title: "Nearly four centuries, from School Street to the Fenway.",
    lede: "From its beginning, Boston Latin School has taught its scholars dissent with responsibility and has persistently encouraged it.",
    timeline: [
      { year: "1635", title: "A school for the New World", body: "Founded April 23 by the Town of Boston, antedating Harvard College by more than a year. The first classes meet in the home of the Master, Philemon Pormort.", media: "heritage-first-latin-school-1635" },
      { year: "1670", title: "Ezekiel Cheever", body: "The celebrated author of the Accidence, the accepted Latin grammar of the colonies, becomes Head Master." },
      { year: "1748", title: "School Street", body: "A new home on the south side of School Street. Admission is determined by examination.", media: "heritage-school-street-1748" },
      { year: "1776", title: "Five signers", body: "John Hancock, Samuel Adams, Benjamin Franklin, Robert Treat Paine, and William Hooper — all Latin School pupils — sign the Declaration of Independence.", media: "founder-benjamin-franklin" },
      { year: "1844", title: "The Association is born", body: "Head Master Epes Sargent Dixwell founds the Boston Latin School Association and makes the dream of a school library a reality." },
      { year: "1877", title: "Parker Bailey", body: "The first African American graduate of the Public Latin School." },
      { year: "1922", title: "Avenue Louis Pasteur", body: "A new school building opens in the Fenway neighborhood, where the school resides today." },
      { year: "1972", title: "A school for all", body: "Boston Latin School welcomes women students for the first time in September." },
      { year: "1998", title: "Cornelia A. Kelley H’44", body: "Appointed Head Master in August, the first woman to serve in the post; she oversees construction of an addition devoted to the arts." },
      { year: "2022", title: "Jason P. Gallagher ’91", body: "Named Boston Latin School’s 29th leader after a robust screening process." },
    ],
  },
  academics: {
    eyebrow: "Academics",
    title: "Rigor in the classical tradition. Curiosity in every discipline.",
    body: "The required studies are intended to inspire a love for learning and provide the skills needed to pursue further knowledge in college and throughout life — from four years of Latin to an interdisciplinary capstone.",
    requirements: [
      { value: "4 years", label: "English", detail: "Grades 9–12 and a research paper" },
      { value: "4 years", label: "Latin", detail: "If entering in grade 7 (3 years if entering in grade 9)" },
      { value: "4 years", label: "Mathematics", detail: "Beginning with Algebra 1" },
      { value: "4 years", label: "Modern Language" },
      { value: "3 years", label: "History", detail: "Including U.S. History" },
      { value: "3 years", label: "Science" },
    ],
    programs: [
      { title: "Clough Center for Global Understanding", body: "Short-term study around the globe and a global perspective integrated throughout the curriculum.", href: links.cloughCenter, external: true },
      { title: "Deitch Leadership Institute", body: "Experiential learning focused on leadership in the professional world.", href: links.fellowships, external: true },
      { title: "Schawbel College Resource Center", body: "College guidance that helps every student navigate what comes next." },
      { title: "Wolk Center for Innovation & Entrepreneurship", body: "Space and support for student invention and enterprise." },
      { title: "Keefe Library / Media Center", body: "The central academic and information-access resource of the school." },
      { title: "McCarthy Institute for Transition & Support", body: "Saturday Success School and after-school programs that help students find their place at BLS." },
    ],
  },
  studentLife: {
    eyebrow: "Student Life",
    title: "The intellect, the body, and the spirit.",
    lede: "Varied extracurricular activities afford opportunities for pursuing intellectual, social, artistic, civic, and athletic goals.",
    pillars: [
      { title: "Athletics", body: "Hundreds of students compete on 59 teams across 30 sports, led by Jack Owens ’03, the Michael A. Leven ’55 Director of Athletics.", media: "stefan-fontin-court", href: links.athletics, external: true },
      { title: "The Arts", body: "Nearly 70% of students participate — from general music and visual art to ensembles that perform at Symphony Hall, in a two-story Arts Wing with a Black Box Theater.", media: "reunion-weekend-saxophone", href: links.arts, external: true },
      { title: "Public Declamation", body: "Part of the earliest classical curriculum, revived in the mid-1800s. Four times each year students compete to declaim in the Assembly Hall; Prize Declamation takes place on Reunion Weekend.", href: links.declamation, external: true },
      { title: "Fellowships", body: "Babbitt, Deitch, Seevak, Topol, and Ward fellowships place students in public service, human rights, peace, and leadership work.", media: "clough-center-conversation", href: links.fellowships, external: true },
    ],
  },
  values: {
    eyebrow: "Core Values",
    title: "T.H.R.I.V.E.",
    lede: "As an engaged, vibrant, and evolving community, BLS embraces six core values.",
    items: [
      { letter: "T", text: "Together we are stronger." },
      { letter: "H", text: "Honor our history, speak truth to the present, and lead into the future." },
      { letter: "R", text: "Respect each other, our unique identities, and the fundamental humanity of each person." },
      { letter: "I", text: "Impact the world, locally and globally." },
      { letter: "V", text: "Value our bodies, minds, and holistic well-being." },
      { letter: "E", text: "Embody excellence through our efforts and deeds." },
    ],
  },
  faculty: {
    eyebrow: "Faculty & Educational Community",
    title: "Teachers who make not knowing less frightening.",
    body: "Many BLS educators were Latin School students themselves. Physics teachers Jesse Southwick ’94 and Aaron Osowiecki built Energizing Physics — an open-source curriculum shaped by student questions — and colleagues across the building pass on what was once passed to them.",
    media: "physics-classroom-osowiecki",
    quote: { text: "If the teacher’s done anything right, then the students don’t need the teacher anymore.", attribution: "Aaron Osowiecki P’22" },
  },
  achievements: {
    eyebrow: "Achievements",
    title: "Recognition earned in classrooms, labs, and the world.",
    items: [
      { title: "Energizing Physics", body: "A BLS-created physics curriculum, shared open-source and used by teachers well beyond the school." },
      { title: "Global Navigators", body: "Clough Center travelers in France, Italy, and beyond — featured in the Fall 2026 Bulletin." },
      { title: "Seevak Fellowship", body: "Stefan Fontin ’27 spent the summer at NeighborHealth’s PACE program in Boston’s South End." },
      { title: "Athletics", body: "Girls Volleyball All-League honors and a Boys Swim Team qualifying for States, as reported by BLS Athletics." },
    ],
  },
  cta: {
    eyebrow: "Explore BLS",
    title: "See Latin School for yourself.",
    lede: "Boston Latin School welcomes fifth- through eighth-grade students who live in Boston, and their families, to Open House tours throughout the year.",
    primary: { label: "Open House & Tours", href: "/events/bls-open-house-winter-2026" },
    secondary: { label: "Official BLS website", href: links.home, external: true },
  },
};

export const blsa: BlsaContent = {
  hero: {
    eyebrow: "Boston Latin School Association · Since 1844",
    title: "Alumni, families, faculty, and friends — united for Latin School.",
    lede: "As an organization of alumni, families, faculty, and friends of BLS, we unite to support our beloved school and one another.",
    media: "reunion-weekend-cheer",
    primaryCta: { label: "Get involved", href: "#engagement" },
    secondaryCta: { label: "Read the Bulletin", href: "/bulletin" },
  },
  about: {
    eyebrow: "About the Association",
    title: "The connection between alumni and the school, for more than 180 years.",
    body: [
      "The Boston Latin School Association was formed in 1844 to raise funds for the school library. More than 180 years later it continues as the connection between the alumni and the school, while supporting the students and faculty of today through its fundraising efforts.",
      "With approximately 20,000 living alumni around the globe, the Association conducts an annual reunion program, an Alumni Day at BLS in the spring, and a professional fundraising effort that supports programs at both the school and the Association.",
    ],
    stats: [
      { value: "1844", label: "Founded" },
      { value: "~20,000", label: "Living alumni" },
      { value: "1997", label: "Foundation & Association merge" },
      { value: "501(c)(3)", label: "Private nonprofit" },
    ],
  },
  mission: {
    eyebrow: "Mission & Beliefs",
    title: "Ensuring the excellence of Boston Latin School.",
    statement: "The Boston Latin School Association is dedicated to ensuring the excellence of Boston Latin School by:",
    pillars: [
      "Building and maintaining relationships among alumni, families, and friends;",
      "Raising funds to enhance the school’s learning environment as well as Association activities; and,",
      "Championing the school through thoughtful advocacy in the best interest of its students, alumni, and families.",
    ],
    beliefs: [
      "The value of diversity and the dignity of the individual.",
      "An accessible, merit-based BLS governed by valid standards of admission and achievement.",
      "A safe, supportive, and academically rigorous environment where students can thrive and become responsible and engaged citizens of the world.",
      "Instilling and rewarding a strong work ethic and teamwork in furtherance of academic excellence.",
      "The active engagement by all alumni, parents, and students toward the betterment of the school.",
    ],
  },
  history: {
    eyebrow: "Our History",
    title: "From a library fund to a global community.",
    timeline: [
      { year: "1844", title: "A library for the school", body: "Head Master Epes Sargent Dixwell founds the Association to raise funds for the school library." },
      { year: "1978", title: "Annual giving begins", body: "Stanley Miller ’48 introduces an annual giving effort as president." },
      { year: "1980", title: "The BLS Foundation", body: "William Looney Jr. ’49 forms the BLS Foundation; with Headmaster Michael Contompasis ’57 he spends five years meeting alumni donors across the country — among the first to raise serious money for a public school." },
      { year: "1997", title: "One Association", body: "The BLS Foundation and the Association, long run as two entities with two boards, merge." },
      { year: "2012–18", title: "Prima Perpetua", body: "A campaign to realize the school’s strategic plan; a lead $5 million gift from Charles ’60 and Gloria Clough establishes the Clough Center for Global Understanding." },
      { year: "Today", title: "A professional, global outreach", body: "Reunions, the Celebration of Latin School, the BLSA Bulletin, and philanthropy that touches every student." },
    ],
  },
  community: {
    eyebrow: "Alumni Community",
    title: "Something for everyone.",
    lede: "The BLSA invites every member of the community to get involved — to consider a gift of time, treasure, or expertise, and to share ideas and feedback.",
    audiences: [
      { title: "Alumni", body: "Reunion Weekend each May, young alumni reunions each fall, regional gatherings, and Points of Pride." },
      { title: "Parents & Families", body: "The BLSA Family Committee builds community for new parents and parent donors, and champions families as equal participants." },
      { title: "Faculty & Staff", body: "Key positions at BLS funded by the Association, from the Leven ’55 Director of Athletics to the Viterbi ’52 Director of Technology." },
      { title: "Friends", body: "Supporters of America’s first public school who help sustain its excellence." },
    ],
    media: "reunion-weekend-50-years-of-women",
  },
  engagement: {
    eyebrow: "Alumni Engagement",
    title: "Ways to stay connected.",
    ways: [
      { title: "Volunteer at Saturday Success School", body: "Alumni volunteers provide individual instruction to students in classes VI, V, and IVB on Saturday mornings.", href: links.volunteer, external: true },
      { title: "Speak at Career Day for Class II", body: "Each March, alumni open students’ minds to professional worlds — from health careers to law to music.", href: "/events/career-day-for-class-ii-2027" },
      { title: "Judge the Science Fair", body: "Alumni with an interest in science serve as judges for BLS Science Day each year.", href: links.volunteer, external: true },
      { title: "Join your Reunion Committee", body: "Plan Reunion Weekend activities for your classmates and help build support for your class gift.", href: links.classesAndReunions, external: true },
      { title: "Serve on a Standing Committee", body: "Alumni from many generations bring their expertise to the Board’s standing committees.", href: links.boardOfTrustees, external: true },
      { title: "Update your information", body: "Make sure the BLSA has your preferred email so you never miss the Bulletin or @blsa eNewsletter.", href: links.submitUpdate, external: true },
    ],
  },
  leadership: {
    eyebrow: "Leadership",
    title: "Stewardship for the next generation.",
    letter: {
      quote: "Nearly four centuries after Boston Latin School was founded, that spirit remains remarkably consistent. Knowledge and character still matter here, and so, just as much, does staying teachable.",
      media: "gallagher-and-kelly",
      people: [
        { name: "Peter G. Kelly ’83", title: "President, Boston Latin School Association" },
        { name: "Jason P. Gallagher ’91, P’18,’21", title: "Head of School, Boston Latin School" },
      ],
    },
    staff: [
      { name: "Peter G. Kelly ’83", title: "President" },
      { name: "Felipe Flores", title: "Vice President of Finance & Operations" },
      { name: "Marybeth Oskowski", title: "Senior Director of Development" },
      { name: "Samantha Cheung ’08", title: "Director of Annual Giving" },
      { name: "Carolyn Gillis", title: "Director of Alumni Relations & Special Projects" },
      { name: "Christopher Wright", title: "Director of Impact Philanthropy" },
    ],
    trustees: {
      body: "The Board of Trustees sets the policies of the Association, selects and oversees its president, approves strategy and program commitments, sets responsible budgets, manages the endowment, and represents the Association’s interests to the public.",
      committees: [
        "Advocacy", "Audit", "Awards", "Black Alumni Advisory (BAAC)", "Compensation", "Executive",
        "Family", "Finance", "Friends of Athletics", "Governance & Nominating", "Investment", "Technology",
      ],
      cta: { label: "Board of Trustees", href: links.boardOfTrustees, external: true },
    },
  },
  support: {
    eyebrow: "Institutional Support",
    title: "Key roles at BLS, funded by the Association.",
    body: "Donor funding provides for nine or more key positions housed at Boston Latin School — people who touch every student’s experience — including:",
    roles: [
      "Leven Director of Athletics",
      "Director of the Schawbel College Resource Center",
      "Viterbi Director of Technology",
      "Special Assistant to the Head of School",
      "Director of the McCarthy Institute for Transition & Support",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "We’d love to hear from you.",
    lede: "Questions about reunions, giving, the Bulletin, or getting involved — send us a note and the right person will follow up.",
  },
};

export const giving: GivingContent = {
  hero: {
    eyebrow: "Giving to BLS and the BLSA",
    title: "Every student. Every day. Because of you.",
    lede: "Gifts from alumni, parents, faculty, families of alumni, and friends augment the opportunities available to every student at Latin School — and reaffirm the lifelong connection to BLS.",
    media: "clough-center-group",
    primaryCta: { label: "Make a gift", href: "#give" },
    secondaryCta: { label: "See the impact", href: "#impact" },
  },
  why: {
    eyebrow: "Why Giving Matters",
    title: "Public school. Private philanthropy. Exceptional outcomes.",
    body: [
      "Boston Latin School is a public school. The Boston Latin School Association — a private, nonprofit 501(c)(3) — exists so that philanthropy can support the vision of the school’s administration and the educational journey of every current student.",
      "Financial contributions supply much-needed resources to BLS and allow the Association to offer a wide array of programs and services to alumni. The generosity of alumni, parents, and friends makes all the difference each year.",
    ],
    quote: { text: "Everyone who invests in BLS is investing in a better future for our world.", attribution: "Sophia Ahearn ’22" },
  },
  impact: {
    eyebrow: "Institutional Impact",
    title: "Donor funding positively impacts every single student.",
    lede: "Through a breadth of programs and opportunities — and through key roles at the school, including:",
    keyRoles: [
      "Leven Director of Athletics",
      "Director of the Schawbel College Resource Center",
      "Viterbi Director of Technology",
      "Special Assistant to the Head of School",
      "Director of the McCarthy Institute for Transition & Support",
    ],
  },
  ways: {
    eyebrow: "Ways to Give",
    title: "Many paths to the same purpose.",
    lede: "Prefer to give another way? Each of these is handled personally by the BLSA development team.",
    items: [
      { title: "By Phone or Mail", body: "Call the Director of Annual Giving at (617) 424-1635, or mail a check payable to the Boston Latin School Association, 300 Fenway, Suite A375, Boston, MA 02115.", href: "/contact?topic=giving" },
      { title: "Monthly Giving", body: "Spread your support across the year with a recurring gift — charged on the first business day of each month, and easy to change at any time.", href: "#give" },
      { title: "Pledge Gifts", body: "Spread your gift intention over up to five years, payable monthly, quarterly, or annually.", href: "/contact?topic=giving" },
      { title: "Securities & Stock", body: "Gifts of appreciated securities held longer than one year may offer tax advantages. The BLSA finance team will guide the transfer.", href: "/contact?topic=giving" },
      { title: "Corporate Matching Gifts", body: "Many employers match gifts dollar for dollar or more — doubling or tripling your impact.", href: "/contact?topic=giving" },
      { title: "Donor-Advised Funds", body: "Recommend a grant through your DAF sponsor using the BLSA’s EIN, 04-6035973.", href: "/contact?topic=giving" },
      { title: "Memorial & Tribute Gifts", body: "Honor a classmate, family member, or friend; the BLSA will notify your designee personally.", href: "#give" },
      { title: "Planned Gifts", body: "Bequests, charitable gift annuities, trusts, IRA distributions, life insurance, and real estate.", href: "/contact?topic=giving" },
      { title: "Name an Assembly Hall Seat", body: "A five-year commitment of $1,635 or more to the Annual Fund names a seat beneath the frieze honoring Franklin, Hancock, Emerson, and Bernstein.", href: "/contact?topic=giving" },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions.",
    items: [
      { question: "Is my gift tax-deductible?", answer: "The Boston Latin School Association is a private, nonprofit 501(c)(3) organization (Tax ID 04-6035973). Gifts are deductible to the extent allowed by law; please consult your tax advisor." },
      { question: "Can I direct my gift to a specific area?", answer: "Yes. Choose a designation such as Athletics, Arts, Technology, Fellowships, Student Support, or the Clough Center — or give to the Annual Fund, which supports the school’s most important priorities wherever they arise." },
      { question: "How does a recurring gift work?", answer: "Monthly gifts are charged automatically on the first business day of each month. You can change the amount or cancel at any time, and you receive an annual giving statement summarizing your deduction." },
      { question: "Can I make a gift in honor or memory of someone?", answer: "Absolutely. Add a tribute to your gift and the BLSA will mail your designee a personalized letter letting them know of your generosity." },
      { question: "Will my information be shared?", answer: "No. The BLSA respects the privacy of all donors and will not, under any circumstances, sell, share, or trade the personal or business information of its donors." },
      { question: "Can I give by phone or mail instead?", answer: "Yes. Call the Director of Annual Giving at (617) 424-1635, or mail a check payable to the Boston Latin School Association at 300 Fenway, Suite A375, Boston, MA 02115." },
    ],
  },
};

export const store: StoreContent = {
  hero: {
    eyebrow: "The Official Boston Latin School Store",
    title: "Purple and gold, with purpose.",
    lede: "The Boston Latin School Store is the only authorized seller of BLS spirit wear and logo products. Every purchase supports students — 100% of profits go to benefit our students and school.",
    media: "stefan-fontin-portrait",
    primaryCta: { label: "Shop online", href: "/school-store#categories" },
    secondaryCta: { label: "Browse categories", href: "#categories" },
  },
  intro: {
    eyebrow: "School Spirit",
    title: "From Class VI to the Golden Diploma.",
    body: [
      "Whether you are a new seventh-grader, a proud parent, a Class I senior, or an alumnus returning for your 50th, the School Store carries the colors that connect every generation of Latin School.",
      "Products, prices, and availability are managed by the BLSA store team. Browse categories here, then complete your purchase through the online store or in person at school.",
    ],
  },
  categories: {
    eyebrow: "Merchandise Categories",
    title: "Explore the collection.",
    lede: "Categories as listed on the official online store. Selection changes throughout the year.",
    groups: [
      { title: "Apparel", items: ["Sweatshirts", "Shirts", "Under Armour", "Pants/Shorts", "Alpaca at BLS"], tone: "violet" },
      { title: "Accessories", items: ["Hats, Scarves, Ties, Headbands", "Winter Hats/Scarves", "Bracelets / Jewelry", "Car Items"], tone: "gold" },
      { title: "Home & Gifts", items: ["Bottles and Mugs", "Holiday Ornaments", "Novelty Items", "Diploma Frames", "Misc. Items"], tone: "ink" },
      { title: "Classes & Milestones", items: ["Class of 2027", "Class of 2032", "Grade 9 New Students", "Senior Class of 2027 Signs", "BLS Balloons & Graduation Balloons"], tone: "lavender" },
      { title: "Teams & Spirit", items: ["Football Team", "Boys Hockey Team", "Spirit Day"], tone: "violet" },
      { title: "New & Little Wolfpack", items: ["Just Arrived", "Recent New Arrivals", "Alumni Suggestions", "Infant/Toddler Items"], tone: "gold" },
    ],
  },
  visit: {
    eyebrow: "Shop in Person",
    title: "Find the store at school.",
    lede: "Hours as published by the BLS Store. Please confirm with the store before visiting.",
    hours: [
      { title: "Regular hours", body: "Fridays during the lunch periods, 11:20 a.m. to 12:40 p.m., during the school year — for students, parents, and alumni. Closed on school holidays that fall on Fridays." },
      { title: "Online, any time", body: "Browse every category in the authorized online store. Shipping fees are added from the store’s Shipping Fees category at checkout." },
      { title: "Order by mail", body: "Print the order form from the official store page and mail it to the BLS Store." },
    ],
  },
  cta: {
    eyebrow: "Official Store",
    title: "Ready to show your Latin School pride?",
    lede: "Browse spirit wear and gifts that support Boston Latin School students.",
    primary: { label: "Shop online", href: "/school-store#categories" },
    contact: "Questions? Contact Ilene DeAngelo at deangelo@blsa.org.",
  },
};
