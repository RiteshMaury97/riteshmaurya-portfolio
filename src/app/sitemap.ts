import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://riteshmaurya.dev"; return ["", "/projects", "/resume", "/contact"].map(path => ({ url: `${base}${path}` })); }
