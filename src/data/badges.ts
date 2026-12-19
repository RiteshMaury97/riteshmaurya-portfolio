import type { Badge } from "@/types";
export const badges: Badge[] = Array.from({ length: 8 }, () => ({
  name: "TODO",
  issuer: "TODO",
  date: "TODO",
  url: "#",
}));
export async function getBadges() {
  return badges;
}
