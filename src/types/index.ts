export type ProjectStatus = "LIVE" | "IN PROGRESS" | "HACKATHON";
export type Project = {
  slug: string;
  name: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  github: string;
  live: string;
};
export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  credentialUrl: string;
  verifiedUrl: string;
  asset?: string;
};
export type Badge = {
  name: string;
  issuer: string;
  date: string;
  url: string;
  image?: string;
};
export type Social = {
  id: string;
  label: string;
  url: string;
  icon: string;
  handle: string;
};
