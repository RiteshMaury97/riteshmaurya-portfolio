import type { Project } from "@/types";
export const projects: Project[] = [
  {
    slug: "mindmate-ai",
    name: "Mindmate AI",
    description: "Built for a hackathon; won second place.",
    status: "HACKATHON",
    stack: ["AI"],
    github: "#",
    live: "#",
  },
  {
    slug: "designvault",
    name: "DesignVault",
    description:
      "A project in progress built with Next.js 15, TypeScript, shadcn/ui, and Redis.",
    status: "IN PROGRESS",
    stack: ["Next.js 15", "TypeScript", "shadcn/ui", "Redis"],
    github: "#",
    live: "#",
  },
  {
    slug: "satyam-school",
    name: "Satyam International School website",
    description: "A school website built with Next.js App Router.",
    status: "LIVE",
    stack: ["Next.js App Router"],
    github: "#",
    live: "https://sischool.in",
  },
  {
    slug: "certificate-portal",
    name: "School Certificate Portal",
    description:
      "Students look up certificates without login, with an admin panel and DPDP Act compliance.",
    status: "LIVE",
    stack: ["React Router", "Firebase DB and Auth", "Cloudflare R2"],
    github: "#",
    live: "#",
  },
  {
    slug: "sis-voting",
    name: "SiS Voting Machine",
    description:
      "School voting web app with guest QR codes, geolocation checks, and an admin panel with volunteers.",
    status: "LIVE",
    stack: ["Firebase", "ImageKit", "Google SMTP"],
    github: "#",
    live: "#",
  },
  {
    slug: "eco-bangle",
    name: "Smart Eco-Bangle Pro",
    description:
      "ESP32 and MPU6050 fall-detection wearable with TypeScript backend and React dashboard.",
    status: "IN PROGRESS",
    stack: ["ESP32", "MPU6050", "Firebase", "React", "SMS gateway"],
    github: "#",
    live: "#",
  },
  {
    slug: "gdg-website",
    name: "GDG website",
    description:
      "Redesigned the admin sidebar for certificates, events, members, and subscribers.",
    status: "LIVE",
    stack: ["Web development"],
    github: "#",
    live: "#",
  },
];
export async function getProjects() {
  return projects;
}
