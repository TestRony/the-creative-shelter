export const projectTypes = [
  "Brand identity",
  "Digital design",
  "Packaging",
  "Editorial",
  "Illustration",
  "Art direction",
  "Something else",
] as const;

export const budgetRanges = ["Under $1,000", "$1,000–$3,000", "$3,000–$6,000", "$6,000+", "Let’s discuss"] as const;

export const contactLimits = {
  name: 100,
  email: 254,
  message: 3000,
  body: 20 * 1024,
};

export type ContactFields = {
  name: string;
  email: string;
  project: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function normaliseContactFields(data: Record<string, unknown>): ContactFields {
  return {
    name: typeof data.name === "string" ? data.name.trim() : "",
    email: typeof data.email === "string" ? data.email.trim() : "",
    project: typeof data.project === "string" ? data.project : "",
    budget: typeof data.budget === "string" ? data.budget : "",
    message: typeof data.message === "string" ? data.message.trim() : "",
  };
}

export function validateContact({ name, email, project, budget, message }: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  if (!name || name.length > contactLimits.name || /[\r\n]/.test(name)) {
    errors.name = "Enter your name on one line.";
  }
  if (email.length > contactLimits.email || !/^[^\s@<>,;:"()[\]\\]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!projectTypes.some((type) => type === project)) {
    errors.project = "Choose the kind of project you have in mind.";
  }
  if (budget && !budgetRanges.some((range) => range === budget)) {
    errors.budget = "Choose one of the listed budget ranges.";
  }
  if (message.length < 10 || message.length > contactLimits.message) {
    errors.message = `Write a message between 10 and ${contactLimits.message.toLocaleString("en-US")} characters.`;
  }

  return errors;
}

export function formatContactMessage(fields: ContactFields): string {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Project: ${fields.project}`,
    fields.budget && `Budget: ${fields.budget}`,
    `\n${fields.message}`,
  ].filter(Boolean).join("\n");
}
