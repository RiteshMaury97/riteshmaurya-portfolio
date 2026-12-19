import type { Metadata } from "next";
import { Shell } from "@/components/site";
import "./globals.css";

const siteUrl = "https://riteshmaurya.dev";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ritesh Maurya | Full-Stack Developer",
    template: "%s | Ritesh Maurya",
  },
  description:
    "Portfolio of Ritesh Maurya, a Full-Stack Developer and Computer Science student based in Dehradun.",
  openGraph: {
    title: "Ritesh Maurya | Full-Stack Developer",
    description: "Web, cloud, and emerging technology.",
    url: siteUrl,
    siteName: "Ritesh Maurya",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritesh Maurya | Full-Stack Developer",
    description: "Web, cloud, and emerging technology.",
  },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ritesh Maurya",
  jobTitle: "Full-Stack Developer",
  homeLocation: { "@type": "Place", name: "Dehradun" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Dev Bhoomi Uttarakhand University",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#070b1a" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem('theme');document.documentElement.classList.toggle('light',t==='light');document.documentElement.classList.toggle('dark',t!=='light')}catch{document.documentElement.classList.add('dark')}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
