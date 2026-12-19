import type { Certificate } from "@/types";
export const certificates: Certificate[] = [
  {
    title: "Apply AI at Work Pathway Completion Certificate",
    issuer: "OpenAI Academy",
    date: "Dec 17, 2026",
    expires: "Jun 17, 2027",
    credentialUrl: "#",
    verifiedUrl: "#",
  },
  ...Array.from({ length: 6 }, () => ({
    title: "TODO",
    issuer: "TODO",
    date: "TODO",
    credentialUrl: "#",
    verifiedUrl: "#",
  })),
];
export async function getCertificates() {
  return certificates;
}
