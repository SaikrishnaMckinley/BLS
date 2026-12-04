import { links } from "@blsa/config";
import type { TestimonialAudience } from "@blsa/types";

/** Designations mirror the impact areas published on bls.org/impact. */
export const campaigns = [
  {
    slug: "annual-fund",
    name: "BLSA Annual Fund",
    shortName: "Annual Fund",
    description: "Unrestricted support for the school’s most important priorities, wherever they arise — the gift that touches every student.",
    supports: ["9+ key roles at BLS", "Academic programs", "Athletics, arts, and technology", "Student support and resources"],
    isDefault: true,
    cover: "arched-doorway",
  },
  {
    slug: "athletics",
    name: "Athletics",
    shortName: "Athletics",
    description: "Coaching, transportation, equipment, and facilities for hundreds of student-athletes.",
    supports: ["35 varsity and sub-varsity coaches", "Transportation", "Athletic equipment and uniforms", "Upgraded Roche Gymnasium"],
    cover: "stefan-fontin-court",
  },
  {
    slug: "arts",
    name: "The Arts",
    shortName: "Arts",
    description: "Instruction and instruments for the nearly 70% of students who take part in the arts.",
    supports: ["After-school arts instructors", "Musical instruments", "Music licensing", "Theater set design", "Travel to music competitions"],
    cover: "reunion-weekend-saxophone",
  },
  {
    slug: "technology",
    name: "Technology",
    shortName: "Technology",
    description: "The tools students and teachers use every day.",
    supports: ["Chromebooks", "Projectors and computers", "Video cameras and microphones", "3D printer"],
    cover: "physics-students-laptops",
  },
  {
    slug: "fellowships",
    name: "Student Fellowships",
    shortName: "Fellowships",
    description: "Summer and academic-year fellowships in public service, human rights, peace, and leadership.",
    supports: ["Ward (Public Service)", "Miller (Washington, D.C. Public Service)", "Babbitt (Public Service)", "Topol (Peace/Non-Violence)", "Seevak (Human Rights)", "Deitch (Leadership)"],
    cover: "stefan-fontin-portrait",
  },
  {
    slug: "student-support",
    name: "Student Support & Resources",
    shortName: "Student Support",
    description: "Programs that help every student find their footing and thrive.",
    supports: ["McCarthy Institute — Saturday Success School and Wolfpack After-School", "Cogan Language Lab", "Keefe Library / Media Center", "Schawbel College Resource Center", "Viterbi Computer Center", "Wolk Center for Innovation and Entrepreneurship"],
    cover: "library-stacks",
  },
  {
    slug: "clough-center",
    name: "Clough Center for Global Understanding",
    shortName: "Global Understanding",
    description: "Short-term study around the globe and a global perspective throughout the curriculum.",
    supports: ["Global travel programs", "Global perspective in the curriculum"],
    cover: "clough-center-group",
  },
] as const;

export const donationOptions = [
  { amountCents: 10000, label: "$100" },
  { amountCents: 25000, label: "$250", isDefault: true },
  { amountCents: 50000, label: "$500" },
  { amountCents: 100000, label: "$1,000" },
];

type SeedTestimonial = { name: string; classYear: number; audience: TestimonialAudience; quote: string; isFeatured?: boolean };

/** Verbatim from bls.org/impact. */
export const testimonials = ([
  { name: "Fatou Balde", classYear: 2027, audience: "current_student", quote: "My favorite thing about BLS is how kind, welcoming, and understanding the people are.", isFeatured: true },
  { name: "Rachel Lantsman", classYear: 2024, audience: "recent_alumni", quote: "My favorite thing about BLS is the community — the resources and support around us.", isFeatured: true },
  { name: "Jed Muzac", classYear: 2024, audience: "recent_alumni", quote: "BLS means learning — it teaches you to overcome and achieve regardless of the challenges." },
  { name: "Minh Nguyen", classYear: 2024, audience: "recent_alumni", quote: "My experiences at BLS are really important to me as they play a big role that shapes my character today." },
  { name: "Okeoghene Ogege-Abedi", classYear: 2024, audience: "recent_alumni", quote: "BLS put me on the right path … I learned many skills and had experiences that gave me a better understanding of the world." },
  { name: "Rabecca Verreault", classYear: 2024, audience: "recent_alumni", quote: "I hope donors know that they are contributing to intelligent, successful, and diverse learners.", isFeatured: true },
  { name: "Fabiola Alanis", classYear: 2023, audience: "recent_alumni", quote: "The Exam School Initiative helped me prepare for Latin School." },
  { name: "Carly Ramos", classYear: 2023, audience: "recent_alumni", quote: "Boston Latin School sets up the blueprint for life. The BLSA gives us the tools…", isFeatured: true },
  { name: "David Santana", classYear: 2023, audience: "recent_alumni", quote: "I couldn’t be more grateful for the opportunities BLS provided me." },
  { name: "Benjamin Fortuin", classYear: 2023, audience: "recent_alumni", quote: "There are so many people who support the school, whether alumni or parents or faculty, and the opportunities they collectively create surpass just your school years.", isFeatured: true },
  { name: "Sophia Ahearn", classYear: 2022, audience: "recent_alumni", quote: "Everyone who invests in BLS is investing in a better future for our world." },
  { name: "Christian Leriche", classYear: 2022, audience: "recent_alumni", quote: "We thrive off of the support of others and the sense of community we share through our rigorous classes." },
  { name: "Xiangan He", classYear: 2021, audience: "recent_alumni", quote: "…Due to the very high quality work and dedication of all the BLS teachers… we get the best quality of education during COVID." },
  { name: "Adam Krom", classYear: 2021, audience: "recent_alumni", quote: "School is really hard … but it’s definitely worth it." },
  { name: "Ruth Shiferaw", classYear: 2021, audience: "recent_alumni", quote: "I feel like BLS definitely gives me perseverance, definitely gives me grit.", isFeatured: true },
  { name: "Alphonse DeVita", classYear: 2020, audience: "recent_alumni", quote: "I am so thankful to everyone who contributes." },
  { name: "Charles Ma", classYear: 2020, audience: "recent_alumni", quote: "Studying the classics lets us envision the world of the past through the eyes of the present." },
  { name: "Lindsay Dieudonne", classYear: 2019, audience: "recent_alumni", quote: "Thank you to all who make it possible for us to pursue our passions and benefit from the joys of sports." },
  { name: "Janna Ramadan", classYear: 2018, audience: "recent_alumni", quote: "For all the things you have done to make this school great, we know we are extremely fortunate." },
  { name: "Van-Ado Jean-Noel", classYear: 2017, audience: "recent_alumni", quote: "Gifts to the BLSA provide computers, research materials, textbooks, lab equipment, and other materials that improve our classroom experience.", isFeatured: true },
] satisfies SeedTestimonial[] as SeedTestimonial[]).map((t) => ({ ...t, sourceUrl: links.impactOfGiving as string }));
