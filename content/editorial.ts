export const about = {
  introduction:
    "I’m a graphic designer drawn to the little details that make a big idea feel human. My work brings together bold type, thoughtful visual systems and a soft spot for the unexpected.",
  philosophy:
    "I believe the most memorable work is clear at the centre and a little wild around the edges. I’m happiest working across identities, illustration and tactile printed matter.",
  interests: ["Type with character", "Print and paper", "Everyday visual surprises"],
  portraitPlaceholder: "/editorial/designer-portrait.svg",
  portraitPlaceholderAlt: "Screen-printed illustration of a designer in profile, in orange, cream and charcoal",
  resumeTemplate: "/editorial/resume-template.txt",
};

export const services = [
  {
    name: "Brand identity",
    description: "A visual world that feels unmistakably yours.",
    deliverables: ["Visual systems", "Brand guidelines"],
    animal: "cat",
    prop: "swatches",
  },
  {
    name: "Logo design",
    description: "Distinctive marks that hold their own at any size.",
    deliverables: ["Wordmarks", "Logo families"],
    animal: "bird",
    prop: "mark",
  },
  {
    name: "Social media design",
    description: "A recognisable rhythm across the places people scroll.",
    deliverables: ["Campaign assets", "Templates"],
    animal: "hamster",
    prop: "screen",
  },
  {
    name: "Packaging design",
    description: "Thoughtful packaging, from shelf to first unboxing.",
    deliverables: ["Pack concepts", "Print layouts"],
    animal: "dog",
    prop: "box",
  },
  {
    name: "Editorial design",
    description: "Clear, inviting layouts for stories worth spending time with.",
    deliverables: ["Publications", "Editorial systems"],
    animal: "bird",
    prop: "book",
  },
  {
    name: "Illustration",
    description: "Characterful images that make good stories stick.",
    deliverables: ["Spot illustration", "Visual narratives"],
    animal: "rabbit",
    prop: "pencil",
  },
  {
    name: "Advertising creatives",
    description: "Campaign visuals with a strong idea at the centre.",
    deliverables: ["Artworks", "Format adaptations"],
    animal: "hamster",
    prop: "poster",
  },
  {
    name: "Typography",
    description: "Type choices and compositions that set the right tone.",
    deliverables: ["Lettering", "Type systems"],
    animal: "bird",
    prop: "type",
  },
  {
    name: "Art direction",
    description: "A clear visual point of view carried through every asset.",
    deliverables: ["Moodboards", "Concept development"],
    animal: "cat",
    prop: "spark",
  },
] as const;

export const tools = [
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Figma",
  "Adobe After Effects",
];

type ExperienceEntry = {
  title: string;
  organisation: string;
  period: string;
  responsibilities: string;
  achievement: string;
  projects: { title: string; href: string }[];
  placeholder?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    title: "Most recent design role",
    organisation: "[Studio or organisation]",
    period: "[Start date – Present or end date]",
    responsibilities: "Add a short description of the design work and collaborations this role involved.",
    achievement: "Add a verified achievement or an important milestone from this role.",
    projects: [],
    placeholder: true,
  },
  {
    title: "Earlier creative role",
    organisation: "[Studio or organisation]",
    period: "[Start date – End date]",
    responsibilities: "Add the projects, mediums and responsibilities that shaped this part of your practice.",
    achievement: "Add a verified accomplishment, recognition or contribution.",
    projects: [],
    placeholder: true,
  },
];
