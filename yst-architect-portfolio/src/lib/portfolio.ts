import culturalAtrium from "@/assets/gedeo_cultural_center_atrium.jpg.asset.json";
import culturalExterior from "@/assets/gedeo_cultural_center_exterior.jpg.asset.json";
import culturalMasterplan from "@/assets/gedeo_cultural_center_masterplan.jpg.asset.json";
import school from "@/assets/project_school.jpg";

// Hero image — real project render
export const heroImage = "/hero-new.png";

export const profile = {
  name: "Yitbarek Sisay",
  initials: "Y.S.T",
  title: "Senior Architect",
  subtitle: "Architect & Interior Designer",
  phone: "0968906598",
  phoneHref: "tel:+251968906598",
  email: "yitbareksisay7@gmail.com",
  location: "Addis Ababa, Ethiopia",
  education: "BA in Architecture — Dilla University",
  summary:
    "I am an architect and interior designer with a BA in Architecture from Dilla University, graduated with top academic results. Self-confident, creative, easy to work with — and above all, a hard worker.",
  statement:
    "What sets my work apart is a real understanding of each client's particular needs. I work comfortably within established teams on a wide variety of schemes, and I bring drawing, sketching and model-making into every stage of design.",
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  context: string;
  year: string;
  image: string;
  summary: string;
  gallery?: { src: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "cultural-center",
    title: "Gedeo Cultural Center",
    type: "Cultural Center Design",
    context: "Academic",
    year: "Dilla University",
    image: culturalExterior.url,
    gallery: [
      { src: culturalAtrium.url, caption: "Atrium interior" },
      { src: culturalMasterplan.url, caption: "Site masterplan" },
      { src: "/projects/cultural-center-extra/main.png", caption: "Main entrance view" },
      { src: "/projects/cultural-center-extra/additional.png", caption: "Detail view" },
    ],
    summary:
      "A public gathering place arranged in petals around a central glass dome, with white fins, curved glazed wings and a fountain plaza.",
  },
  {
    slug: "2b-g24-facade",
    title: "2B+G+24 Mixed-Use Tower",
    type: "Facade Design",
    context: "Freelance",
    year: "2024",
    image: "/projects/facade-2b-g24/1.png",
    gallery: [
      { src: "/projects/facade-2b-g24/1.png", caption: "Facade view 1" },
      { src: "/projects/facade-2b-g24/2.png", caption: "Facade view 2" },
      { src: "/projects/facade-2b-g24/3.png", caption: "Facade view 3" },
      { src: "/projects/facade-2b-g24/4.png", caption: "Facade view 4" },
    ],
    summary:
      "A high-rise mixed-use tower with a contemporary facade composition of layered balconies, vertical fins and curtain glazing.",
  },
  {
    slug: "nova-real-estate-bole",
    title: "Nova Real Estate — Bole Michael",
    type: "Residential Interior Design",
    context: "Elevate Interior Design",
    year: "2024",
    image: "/projects/nova-real-estate/1.png",
    gallery: [
      { src: "/projects/nova-real-estate/1.png", caption: "Living & dining" },
      { src: "/projects/nova-real-estate/2.png", caption: "Kitchen" },
      { src: "/projects/nova-real-estate/3.png", caption: "Living area" },
      { src: "/projects/nova-real-estate/4.png", caption: "Dining space" },
      { src: "/projects/nova-real-estate/5.png", caption: "Kitchen detail" },
      { src: "/projects/nova-real-estate/6.png", caption: "Master bedroom" },
      { src: "/projects/nova-real-estate/7.png", caption: "Master bathroom" },
      { src: "/projects/nova-real-estate/8.png", caption: "Dressing room" },
      { src: "/projects/nova-real-estate/9.png", caption: "Suite overview" },
    ],
    summary:
      "Full interior fit-out of a luxury residential apartment — living, dining, kitchen, master bedroom, bathroom and dressing suite with warm tones and bespoke joinery.",
  },
  {
    slug: "oromia-transport-adama",
    title: "Oromia Transport Authority — Adama",
    type: "Government Office Interior",
    context: "Elevate Interior Design",
    year: "2023",
    image: "/projects/oromia-transport/1.png",
    gallery: [
      { src: "/projects/oromia-transport/1.png", caption: "Reception" },
      { src: "/projects/oromia-transport/2.png", caption: "Open office" },
      { src: "/projects/oromia-transport/3.png", caption: "Corridor" },
      { src: "/projects/oromia-transport/4.png", caption: "Meeting room" },
      { src: "/projects/oromia-transport/5.png", caption: "Director's office" },
      { src: "/projects/oromia-transport/6.png", caption: "Executive suite" },
    ],
    summary:
      "Complete interior redesign of a government transport authority office in Adama city — open workspaces, formal meeting rooms and executive offices.",
  },
  {
    slug: "hitala-trading-office",
    title: "Hitala Trading Office Interior",
    type: "Commercial Office Interior",
    context: "Elevate Interior Design",
    year: "2023",
    image: "/projects/hitala-office/1.png",
    gallery: [
      { src: "/projects/hitala-office/1.png", caption: "Reception lobby" },
      { src: "/projects/hitala-office/2.png", caption: "Open plan office" },
      { src: "/projects/hitala-office/3.png", caption: "Conference room" },
      { src: "/projects/hitala-office/4.png", caption: "Director's room" },
      { src: "/projects/hitala-office/5.png", caption: "Break area" },
    ],
    summary:
      "Contemporary corporate interior for Hitala Trading — a welcoming reception, collaborative open office, and formal boardroom with branded finishes.",
  },
  {
    slug: "small-office-interior",
    title: "Small Office Interior Design",
    type: "Office Interior Design",
    context: "Freelance",
    year: "2023",
    image: "/projects/office-another-small/1.png",
    gallery: [
      { src: "/projects/office-another-small/1.png", caption: "Office view 1" },
      { src: "/projects/office-another-small/2.png", caption: "Office view 2" },
      { src: "/projects/office-another-small/3.png", caption: "Office view 3" },
      { src: "/projects/office-another-small/4.png", caption: "Office view 4" },
    ],
    summary:
      "Compact yet refined office interior maximising natural light, flexible workstations and focused meeting spaces within a tight footprint.",
  },
  {
    slug: "small-office-design-b",
    title: "Boutique Office Interior",
    type: "Office Interior Design",
    context: "Freelance",
    year: "2022",
    image: "/projects/small-office/1.png",
    gallery: [
      { src: "/projects/small-office/1.png", caption: "Main workspace" },
      { src: "/projects/small-office/2.png", caption: "Detail" },
      { src: "/projects/small-office/3.png", caption: "Overview" },
    ],
    summary:
      "A warm, timber-accented office interior with custom shelving, soft ambient lighting and an open layout suited to a small creative team.",
  },
  {
    slug: "restaurant-gurage-sodo",
    title: "Traditional Restaurant — Gurage Zone, Sodo",
    type: "Restaurant Design",
    context: "Freelance",
    year: "2023",
    image: "/projects/restaurant-gurage/1.jpg",
    gallery: [
      { src: "/projects/restaurant-gurage/1.jpg", caption: "Exterior" },
      { src: "/projects/restaurant-gurage/2.png", caption: "Interior dining" },
      { src: "/projects/restaurant-gurage/3.jpg", caption: "Detail" },
      { src: "/projects/restaurant-gurage/4.jpg", caption: "Entrance" },
    ],
    summary:
      "A traditionally inspired restaurant in Sodo town drawing on Gurage vernacular architecture — earthen textures, timber screens and a central communal dining space.",
  },
  {
    slug: "cafe-design",
    title: "Cafe Design",
    type: "Hospitality Interior",
    context: "Freelance",
    year: "2023",
    image: "/projects/cafe/1.png",
    gallery: [
      { src: "/projects/cafe/1.png", caption: "Main seating area" },
      { src: "/projects/cafe/2.png", caption: "Bar counter" },
      { src: "/projects/cafe/3.png", caption: "Lounge corner" },
    ],
    summary:
      "An intimate cafe interior with exposed brick, pendant lighting and booth seating — designed to feel both social and unhurried.",
  },
  {
    slug: "small-boutique",
    title: "Small Boutique Design",
    type: "Retail Interior Design",
    context: "Freelance",
    year: "2022",
    image: "/projects/small-boutique/1.png",
    gallery: [
      { src: "/projects/small-boutique/1.png", caption: "Shop front" },
      { src: "/projects/small-boutique/2.png", caption: "Display area" },
      { src: "/projects/small-boutique/3.png", caption: "Interior" },
      { src: "/projects/small-boutique/4.png", caption: "Detail" },
    ],
    summary:
      "A compact fashion boutique with curated display niches, feature lighting and a refined palette that keeps the focus on the merchandise.",
  },
  {
    slug: "mental-health-hospital",
    title: "Mental Health Hospital",
    type: "Healthcare Design",
    context: "Academic",
    year: "Dilla University",
    image: "/projects/mental-health-hospital/1.png",
    gallery: [
      { src: "/projects/mental-health-hospital/1.png", caption: "Main entrance" },
      { src: "/projects/mental-health-hospital/2.png", caption: "Ward corridor" },
      { src: "/projects/mental-health-hospital/3.png", caption: "Therapy garden" },
      { src: "/projects/mental-health-hospital/4.png", caption: "Outpatient wing" },
      { src: "/projects/mental-health-hospital/5.png", caption: "Exterior view" },
      { src: "/projects/hospital/1.jpg", caption: "Site plan" },
    ],
    summary:
      "A calming, garden-integrated mental health facility designed to reduce anxiety through natural light, landscaped courtyards and human-scale ward clusters.",
  },
  {
    slug: "gift-real-estate",
    title: "Gift Real Estate Facade",
    type: "Residential Facade Design",
    context: "Freelance",
    year: "2022",
    image: "/projects/gift-real-estate/1.jpg",
    gallery: [
      { src: "/projects/gift-real-estate/1.jpg", caption: "Main facade" },
      { src: "/projects/gift-real-estate/2.jpg", caption: "Side elevation" },
      { src: "/projects/gift-real-estate/3.jpg", caption: "Detail" },
    ],
    summary:
      "Contemporary residential facade for Gift Real Estate — a crisp composition of horizontal bands, recessed balconies and feature stone cladding.",
  },
  {
    slug: "g8-building",
    title: "G+8 Commercial Building",
    type: "Facade Design",
    context: "Freelance",
    year: "2022",
    image: "/projects/g8-building/1.jpg",
    summary:
      "A G+8 commercial office building with a glass-and-aluminium curtain wall facade, articulated entrance canopy and rooftop plant screen.",
  },
  {
    slug: "apartment-building",
    title: "Apartment Building",
    type: "Residential Design",
    context: "Academic",
    year: "Dilla University",
    image: "/projects/apartment-building/1.jpg",
    gallery: [
      { src: "/projects/apartment-building/1.jpg", caption: "Front elevation" },
      { src: "/projects/apartment-building/2.jpg", caption: "Perspective view" },
    ],
    summary:
      "A mid-rise residential apartment block with deep balconies, vertical fins for shade and cross-ventilation, and landscaped ground-floor communal spaces.",
  },
  {
    slug: "school-campus",
    title: "School Campus",
    type: "School Design",
    context: "Academic",
    year: "Dilla University",
    image: school,
    summary:
      "Brick classroom wings wrapped around a shaded courtyard, with timber louvers keeping corridors cool and bright.",
  },
  {
    slug: "downtown-apartment",
    title: "Downtown Real Estate Apartment",
    type: "Residential Interior",
    context: "Freelance",
    year: "2024",
    image: "/projects/downtown-apartment/1.png",
    gallery: [
      { src: "/projects/downtown-apartment/1.png", caption: "Common area" },
      { src: "/projects/downtown-apartment/2.png", caption: "Interior detail" },
    ],
    summary:
      "Interior design of the common and shared areas of a downtown Addis Ababa residential apartment development.",
  },
];

export const services = [
  {
    no: "01",
    title: "Architectural Design",
    text: "Residential, apartment, school, hospital and cultural buildings — from first sketch to construction drawings.",
  },
  {
    no: "02",
    title: "Interior Design",
    text: "Spaces planned around how people actually live and work, with materials, lighting and furniture to match.",
  },
  {
    no: "03",
    title: "3D Visualization",
    text: "Photoreal renders and walkthroughs in Lumion, D5 Render and V-Ray so clients see the design before it is built.",
  },
  {
    no: "04",
    title: "Sketch & Model Making",
    text: "Hand drafting, sketching and physical models to explore form and communicate ideas early.",
  },
];

export const software = [
  { name: "Revit", level: 90 },
  { name: "SketchUp", level: 90 },
  { name: "MS Office", level: 91 },
  { name: "ArchiCAD", level: 78 },
  { name: "Illustrator", level: 75 },
  { name: "D5 Render", level: 72 },
  { name: "AutoCAD", level: 70 },
  { name: "Photoshop", level: 67 },
  { name: "Lumion", level: 66 },
  { name: "V-Ray", level: 30 },
];

export const academicWork = [
  "Apartment Design",
  "School Design",
  "Cultural Center Design",
  "Hospital Design",
  "HVAC System Design",
  "Logo Design",
];

export const experience = [
  { period: "2015 — Present", role: "Architect & Interior Designer", place: "Elevate Interior Design" },
  { period: "2014 — Present", role: "Freelance Architect", place: "Independent practice" },
  { period: "Internship", role: "Architecture Intern", place: "BTF Consulting" },
];

export const personalSkills = [
  "Team work",
  "Leadership",
  "Communication",
  "Hard work",
  "Creativity",
  "Fast learner",
  "Problem solving",
  "Presentation",
  "Public speaking",
  "Time management",
];

export const manualSkills = ["Painting", "Drafting", "Sketching", "Model making"];

export const languages = [
  { name: "Amharic", note: "Speak · Listen · Write · Read" },
  { name: "English", note: "Speak · Listen · Write · Read" },
];

export const hobbies = ["Music", "Art", "Podcasts", "Photography", "TED Talks", "Travelling", "Reading"];

export const references = [
  { name: "Yared Getu", role: "Senior Architect", org: "Elevate Interior Design", phone: "0915961701" },
  { name: "Yetimwork Abebe", role: "Senior Architect", org: "Metropolitan Real Estate", phone: "0941937953" },
  { name: "Yemane Getachew (MSc)", role: "Senior Architect", org: "Kibur Consulting", phone: "0922485729" },
];
