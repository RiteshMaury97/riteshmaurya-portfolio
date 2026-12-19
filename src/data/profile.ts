export type HudProfile = {
  subjectId: string;
  statusLabel: string;
  latitude: number;
  longitude: number;
  locationLabel: string;
};

export function formatCoordinate(
  value: number,
  axis: "latitude" | "longitude",
) {
  const hemisphere =
    axis === "latitude" ? (value < 0 ? "S" : "N") : value < 0 ? "W" : "E";
  return `${Math.abs(value).toFixed(4)}° ${hemisphere}`;
}

export const profile = {
  name: "Ritesh Maurya",
  role: "Full-Stack Developer",
  hometown: "Varanasi, Uttar Pradesh",
  basedIn: "Dehradun",
  hud: {
    subjectId: "RM-001",
    statusLabel: "LIVE",
    latitude: 30.3165,
    longitude: 78.0322,
    locationLabel: "DEHRADUN",
  } satisfies HudProfile,
  email: "",
  phone: "",
  githubUsername: "TODO",
  about:
    "I’m Ritesh Maurya, a second-year Computer Science and Engineering student at Dev Bhoomi Uttarakhand University in Dehradun. I’m from Varanasi and interested in full-stack development, cloud computing, and AI.",
  interests: ["Full-stack development", "Cloud computing", "AI"],
};
