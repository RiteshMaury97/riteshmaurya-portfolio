# Ritesh Maurya - Portfolio

A personal portfolio for sharing my work, experience, and interests across web development, cloud computing, and emerging technology. This rebuild focuses on a clear structure, fast content delivery, responsive layouts, and a visual identity that feels like my own.

**Portfolio:** [riteshmaurya-phi.vercel.app](https://riteshmaurya-phi.vercel.app/) | **GitHub:** [RiteshMaury97](https://github.com/RiteshMaury97) | **LinkedIn:** [riteshmaury97](https://www.linkedin.com/in/riteshmaury97)

## What's in the portfolio

- **Home:** An introduction, profile details, skills, education, student ambassador roles, certificates, badges, GitHub activity, social links, featured projects, and contact links.
- **Projects:** A project list with status labels, technology tags, and filters for live work, in-progress work, and hackathons.
- **Resume:** A dedicated resume page with a print-friendly action.
- **Contact:** A contact form with basic server-side field validation and a submission status message.
- **Responsive navigation:** Shared navigation and footer across the site, with custom not-found and loading states.

## Design and interaction

The visual direction is a futuristic, HUD-inspired interface built around a custom 3D scene. The scene includes a central animated core, particles, a grid floor, circuit details, and section-aware camera movement. A profile HUD types in identity and location details as the home page loads.

Other interface details include:

- Dark and light themes, with the selected theme saved in the browser.
- Motion-based section reveals and split-text headings.
- A preloader and route-specific loading skeletons.
- A certificate showcase with an interactive presentation.
- Reduced-motion support and lower graphics settings on smaller or lower-powered devices.
- Metadata, Open Graph image, sitemap, robots rules, and structured person data.

## What changed in this rebuild

The previous portfolio grew from an initial React, Vite, and Firebase project. As features accumulated, some content and utilities brought more complexity and backend dependency than a portfolio needed. This version puts the emphasis back on presenting relevant work and profile information.

- **Content-first architecture:** Portfolio content is organized in typed files under `src/data`, so projects, skills, education, and profile details can be updated without a content database.
- **A focused framework structure:** The site uses the Next.js App Router with shared components and dedicated routes instead of building every feature into one page.
- **Purposeful visual interaction:** The 3D scene and motion are used to support the site's identity, with reduced-motion and device-quality handling.
- **Planned theme support:** Light and dark themes are part of the design system and persist between visits.
- **Simpler data flow:** The portfolio content is local and does not require Firebase to render. An unused Firebase configuration placeholder remains in `src/lib/firebase/client.ts`; it is not imported by the app.
- **More deliberate scope:** The site centers on projects, skills, experience, education, credentials, and contact details rather than unrelated utility features.

## Technology

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- CSS and [Tailwind CSS](https://tailwindcss.com/) 4
- [React Three Fiber](https://r3f.docs.pmnd.rs/) and [Three.js](https://threejs.org/) for the scene
- [Motion](https://motion.dev/) for interface animation
- [Zustand](https://zustand.docs.pmnd.rs/) for shared scene state
- [Vercel](https://vercel.com/) as the intended deployment platform

## Run locally

You'll need Node.js and npm installed.

```bash
git clone https://github.com/RiteshMaury97/riteshmaurya-portfolio.git
cd riteshmaurya-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Available scripts:

```bash
npm run dev    # Start the development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Project structure

```text
src/
|-- app/           # App Router pages, metadata, and contact route
|-- components/    # Shared UI, motion, loading, and 3D scene components
|-- data/          # Typed portfolio content
|-- lib/           # Shared utilities and animation settings
\-- types/         # Shared TypeScript types
```

Most portfolio text and entries can be edited in `src/data/`. Page layouts and shared sections are in `src/components/site.tsx`; route entry points are in `src/app/`.

## Before publishing changes

Some project, certificate, badge, and social entries still contain `TODO` values or placeholder links. Update those records in `src/data/` before presenting them as complete. The contact endpoint currently validates the submitted fields and redirects with a status; it does not deliver or store messages. Add a delivery provider before relying on it to receive inquiries.

The sitemap and metadata currently use `https://riteshmaurya.dev` as the canonical site URL. Update the site URL in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` if the production domain differs.

## About

I'm Ritesh Maurya, a Computer Science and Engineering student and full-stack developer based in Dehradun. I'm interested in building web applications, exploring cloud technologies, and learning about AI.

- **Portfolio:** [riteshmaurya-phi.vercel.app](https://riteshmaurya-phi.vercel.app/)
- **GitHub:** [github.com/RiteshMaury97](https://github.com/RiteshMaury97)
- **LinkedIn:** [linkedin.com/in/riteshmaury97](https://www.linkedin.com/in/riteshmaury97)

---

This portfolio is a work in progress and an ongoing application of lessons from my first website: plan the structure, keep features relevant, and make future updates easier.
