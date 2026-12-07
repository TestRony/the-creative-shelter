export const site = {
  name: "The Creative Shelter",
  tagline: "A little shelter for big ideas.",
  description: "An illustrated graphic design portfolio for curious people. Six shelter rooms house experiments in identity, packaging, illustration and more.",
  url: process.env.SITE_URL || "",
  designer: {
    name: "Kunal Sant",
    portrait: "",
    portraitAlt: "",
    resume: "",
  },
  contact: {
    email: process.env.CONTACT_PUBLIC_EMAIL || "",
    socials: [] as { label: string; href: string }[],
  },
  hero: {
    headline: ["Good design.", "Good company."],
    annotation: "the door’s always open!",
    intro: "A graphic design portfolio where brands find their personality and good ideas find a place to call home.",
  },
};

export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? siteBasePath + path : path;
}

export function absoluteSiteUrl(path: string) {
  return new URL(path.replace(/^\//, ""), site.url.replace(/\/$/, "") + "/").href;
}

export function absolutePageUrl(path: string) {
  const pagePath = process.env.SHELTER_STATIC_EXPORT === "1" && !path.endsWith("/") ? path + "/" : path;
  return absoluteSiteUrl(pagePath);
}

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "rooms", label: "The Rooms" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export function homeSection(id: string) {
  return id === "home" ? "/" : `/#${id}`;
}
