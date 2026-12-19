import Link from "next/link";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { ambassadorRoles } from "@/data/ambassador";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { badges } from "@/data/badges";
import { skillGroups } from "@/data/skills";
import { ThemeToggle } from "@/components/theme-toggle";
import { ProjectFilter } from "@/components/project-filter";
import { CertificateShowcase } from "@/components/certificate-showcase";
import { PrintButton } from "@/components/print-button";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { CanvasHost } from "@/components/three/CanvasHost";
import { Preloader } from "@/components/loading/Preloader";
import { timeline } from "@/lib/animation/constants";
import { SplitText } from "@/components/motion/SplitText";
import { NetworkGrid } from "@/components/social/NetworkGrid";
import { HeroHud } from "@/components/hero/HeroHud";

export function Navbar() {
  return (
    <header className="topbar">
      <Reveal delay={timeline.navbar}>
        <Link href="/" className="brand mono">
          <span className="brand-mark">RM</span> RITESH MAURYA{" "}
          <span className="brand-divider">/</span> PORTFOLIO
        </Link>
      </Reveal>
      <nav aria-label="Main navigation">
        <RevealGroup className="nav-reveal-group" delay={timeline.navbar}>
          <Link href="/#systems">Systems</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/resume">Resume</Link>
          <Link href="/contact">Contact</Link>
        </RevealGroup>
      </nav>
      <Reveal delay={timeline.navbar + 0.25}>
        <ThemeToggle />
      </Reveal>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <Reveal>
        <div className="footer-line">
          <span className="mono">END OF TRANSMISSION // RM-01</span>
          <span>© Ritesh Maurya</span>
          <Link href="#top">Back to top ↑</Link>
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <Network compact />
      </Reveal>
    </footer>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <CanvasHost />
      <Preloader />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
function Section({
  id,
  code,
  title,
  children,
  className = "",
}: {
  id?: string;
  code: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`section ${className}`}
      data-scene-section={sectionKey(title)}
    >
      <Reveal>
        <div className="section-head">
          <span className="mono eyebrow">
            <SplitText text={`${code} // ${title.toUpperCase()}`} />
          </span>
          <span className="section-rule" />
        </div>
      </Reveal>
      <Reveal delay={timeline.sectionStep}>
        <div className="section-content">{children}</div>
      </Reveal>
    </section>
  );
}
function sectionKey(title: string) {
  const normalized = title.toLowerCase();
  if (normalized.startsWith("ambassador")) return "ambassador";
  if (normalized.startsWith("badge")) return "badges";
  if (normalized.startsWith("network")) return "social";
  if (normalized.startsWith("selected project")) return "projects";
  return normalized.split(" ")[0];
}
function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`hud-card ${className}`}>
      <RevealGroup className="card-inner">{children}</RevealGroup>
    </article>
  );
}
export function ProjectCards({ limit }: { limit?: number }) {
  return (
    <div className="project-grid">
      {projects.slice(0, limit).map((p, i) => (
        <Reveal key={p.slug} order={i}>
          <Card>
            <div className="card-meta mono">
              <span>PRJ.{String(i + 1).padStart(2, "0")}</span>
              <span
                className={`status status-${p.status.toLowerCase().replaceAll(" ", "-")}`}
              >
                {p.status}
              </span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="tag-row">
              {p.stack.map((t) => (
                <span className="tag mono" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="card-links">
              <span className="mono">LINKS</span>
              {p.live !== "#" ? (
                <a href={p.live} target="_blank" rel="noreferrer">
                  LIVE ↗
                </a>
              ) : (
                <span className="todo mono">LIVE: TODO</span>
              )}
              {p.github !== "#" ? (
                <a href={p.github}>GITHUB ↗</a>
              ) : (
                <span className="todo mono">GITHUB: TODO</span>
              )}
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
export function Network({ compact = false }: { compact?: boolean }) {
  return <NetworkGrid compact={compact} />;
}
export function HomeContent() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <Reveal delay={timeline.heroLabel}>
            <div className="mono eyebrow">
              <span className="pulse" /> SYS.01 {"//"} IDENTITY{" "}
              <span className="hero-index">BUILD 2026.12</span>
            </div>
          </Reveal>
          <Reveal delay={timeline.core}>
            <p className="hero-kicker mono">HUMAN / MACHINE INTERFACE</p>
          </Reveal>
          <Reveal delay={timeline.heroName}>
            <h1>
              <SplitText text="Ritesh" />
              <br />
              <span>
                <SplitText text="Maurya" />
              </span>
              <b className="cursor">_</b>
            </h1>
          </Reveal>
          <Reveal delay={timeline.heroRole}>
            <p className="role-line">
              Full-Stack Developer <span className="accent">{"//"}</span>{" "}
              Computer Science Student
            </p>
            <div className="hero-status mono">
              <span>STATUS: ONLINE</span>
              <i /> OPEN TO OPPORTUNITIES
            </div>
            <p className="hero-intro">
              Building across the web, cloud, and emerging technology.
            </p>
          </Reveal>
          <Reveal delay={timeline.heroActions}>
            <div className="button-row">
              <Reveal order={0}>
                <Link className="button button-primary" href="/projects">
                  View Projects <span>↗</span>
                </Link>
              </Reveal>
              <Reveal order={1}>
                <Link className="button" href="/resume">
                  Download Resume <span>↓</span>
                </Link>
              </Reveal>
              <Reveal order={2}>
                <Link className="button button-quiet" href="/contact">
                  Contact <span>→</span>
                </Link>
              </Reveal>
            </div>
          </Reveal>
        </div>
        <HeroHud />
        <Reveal delay={timeline.heroHint}>
          <div className="hero-bottom mono">
            <span className="scroll-hint">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 4v16m-7-7 7 7 7-7" />
              </svg>{" "}
              SCROLL TO EXPLORE
            </span>
            <span>
              SYS STATUS <b>ALL NOMINAL</b>
            </span>
          </div>
        </Reveal>
      </section>
      <div id="systems" className="content-wrap">
        <Section code="SYS.02" title="About">
          <div className="about-layout">
            <h2>
              Person
              <br />
              <span>behind the</span>
              <br />
              interface.
            </h2>
            <div>
              <p className="lead">{profile.about}</p>
              <div className="facts">
                <div>
                  <span className="mono">ORIGIN</span>
                  <b>{profile.hometown}</b>
                </div>
                <div>
                  <span className="mono">BASE</span>
                  <b>{profile.basedIn}</b>
                </div>
                <div>
                  <span className="mono">FOCUS</span>
                  <b>{profile.interests.join(" · ")}</b>
                </div>
              </div>
              <p className="competition mono">
                COMPETITIONS <i>{"//"}</i> SIH internal round participant
              </p>
            </div>
          </div>
        </Section>
        <Section code="SYS.03" title="Skills">
          <div className="skill-grid">
            {skillGroups.map((group, i) => (
              <Reveal key={group.name} order={i}>
                <Card>
                  <div className="card-meta mono">
                    <span>0{i + 1} / MODULE</span>
                    <span className="skill-diamond">◇</span>
                  </div>
                  <h3>{group.name}</h3>
                  <div className="tag-row">
                    {group.items.map((item) => (
                      <span className="tag mono" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
        <Section code="SYS.04" title="Ambassador Positions">
          <div className="ambassador-grid">
            {ambassadorRoles.map((role, i) => (
              <Reveal key={role.role} order={i}>
                <Card className="ambassador-card">
                  <span className="org-stamp mono">
                    {role.organization.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="mono eyebrow">ROLE 0{i + 1}</span>
                  <h3>{role.role}</h3>
                  <div className="card-meta mono">
                    <span>{role.organization}</span>
                    {role.year && <span>{role.year}</span>}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
        <Section code="SYS.05" title="Certificates">
          <CertificateShowcase />
        </Section>
        <Section code="SYS.06" title="Badge Wall">
          <div className="badge-grid">
            {badges.slice(0, 6).map((badge, i) => (
              <Reveal key={i} order={i}>
                <Card className="badge-card">
                  <div className="badge-emblem">◇</div>
                  <div>
                    <span className="mono eyebrow">BADGE / 0{i + 1}</span>
                    <h3>{badge.name}</h3>
                    <p>
                      {badge.issuer} · {badge.date}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
        <Section code="SYS.07" title="GitHub">
          <GitHubModule />
        </Section>
        <Section code="SYS.08" title="Network Grid">
          <p className="section-note">
            Connect across the network. Add profile URLs in{" "}
            <code>src/data/socials.ts</code>.
          </p>
          <Network />
        </Section>
        <Section code="SYS.09" title="Selected Projects">
          <ProjectCards limit={3} />
          <div className="section-action">
            <Link href="/projects" className="text-link mono">
              ACCESS PROJECT ARCHIVE ↗
            </Link>
          </div>
        </Section>
        <section className="contact-cta">
          <span className="mono eyebrow">SYS.10 // OPEN CHANNEL</span>
          <h2>
            Have a project
            <br />
            in mind?
          </h2>
          <Link href="/contact" className="button button-primary">
            Initiate Contact <span>→</span>
          </Link>
          <span className="cta-coordinate mono">CHANNEL: AVAILABLE</span>
        </section>
      </div>
    </>
  );
}
async function GitHubModule() {
  const username = profile.githubUsername;
  let repos: {
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
  }[] = [];
  let ok = false;
  if (username !== "TODO") {
    try {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=4`,
        { next: { revalidate: 3600 } },
      );
      if (res.ok) {
        repos = await res.json();
        ok = true;
      }
    } catch {
      /* API fallback is rendered below. */
    }
  }
  return (
    <div className="github-module">
      <Card>
        <div className="card-meta mono">
          <span>GITHUB / PROFILE</span>
          <span className="status">{ok ? "CONNECTED" : "AWAITING CONFIG"}</span>
        </div>
        <h3>@{username}</h3>
        <p>
          Contribution graph and top repositories will appear when the GitHub
          username is configured.
        </p>
        {username === "TODO" ? (
          <span className="todo mono">PROFILE URL: TODO</span>
        ) : (
          <a className="text-link mono" href={`https://github.com/${username}`}>
            OPEN PROFILE
          </a>
        )}
        <div
          className="contribution-grid"
          aria-label="GitHub contribution activity placeholder"
        >
          {Array.from({ length: 90 }, (_, i) => (
            <i key={i} style={{ opacity: (((i * 17 + 9) % 5) + 1) / 7 }} />
          ))}
        </div>
      </Card>
      <div className="repo-grid">
        {repos.length ? (
          repos.map((r) => (
            <Card key={r.name}>
              <h3>{r.name}</h3>
              <p>{r.description ?? ""}</p>
              <span className="mono">â˜… {r.stargazers_count}</span>
            </Card>
          ))
        ) : (
          <Card>
            <span className="mono eyebrow">TOP REPOSITORIES</span>
            <p>
              Configure <code>githubUsername</code> in{" "}
              <code>src/data/profile.ts</code> to load public repositories.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
export function ProjectsPage() {
  return (
    <div className="content-wrap subpage">
      <div className="page-intro">
        <Reveal>
          <span className="mono eyebrow">SYS.11 // PROJECT ARCHIVE</span>
          <h1>
            Build log<span className="accent">.</span>
          </h1>
          <p>Projects, experiments, and systems in progress.</p>
        </Reveal>
      </div>
      <ProjectFilter />
    </div>
  );
}
export function ResumePage() {
  return (
    <div className="content-wrap subpage resume-page">
      <div className="page-intro">
        <Reveal>
          <span className="mono eyebrow">SYS.12 // PERSONNEL FILE</span>
          <h1>
            Resume<span className="accent">.</span>
          </h1>
          <p>
            {profile.name} · {profile.role}
          </p>
          <PrintButton />
        </Reveal>
      </div>
      <Section code="01" title="Education">
        {education.map((e, index) => (
          <Reveal key={e.institution} order={index}>
            <div className="resume-row">
              <div>
                <h3>{e.institution}</h3>
                <p>
                  {e.program} · {e.detail}
                </p>
              </div>
              <div className="mono">
                {e.period} {e.showMarks && `· ${e.result}`}
              </div>
            </div>
          </Reveal>
        ))}
      </Section>
      <Section code="02" title="Skills">
        <p>
          {skillGroups
            .map((g) => `${g.name}: ${g.items.join(", ")}`)
            .join("  /  ")}
        </p>
      </Section>
      <Section code="03" title="Community">
        {ambassadorRoles.map((r, index) => (
          <Reveal key={r.role} order={index}>
            <div className="resume-row">
              <h3>{r.role}</h3>
              <span className="mono">{r.year}</span>
            </div>
          </Reveal>
        ))}
      </Section>
      <Section code="04" title="Projects">
        <ProjectCards />
      </Section>
      <Section code="05" title="Certificates">
        <p>
          {certificates[0].title} · {certificates[0].issuer} ·{" "}
          {certificates[0].date}
        </p>
      </Section>
    </div>
  );
}
export async function ContactPage({ sent }: { sent?: string }) {
  return (
    <div className="content-wrap subpage">
      <div className="page-intro">
        <Reveal>
          <span className="mono eyebrow">SYS.13 // CONTACT TERMINAL</span>
          <h1>
            Open a<br />
            channel<span className="accent">.</span>
          </h1>
          <p>Send a message through the contact terminal.</p>
        </Reveal>
      </div>
      {sent === "1" && (
        <p className="form-success" role="status">
          FORM VALIDATED // Delivery connector pending.
        </p>
      )}
      {sent === "error" && (
        <p className="form-error" role="alert">
          FORM ERROR // Check the fields and try again.
        </p>
      )}
      <form className="contact-form" action="/api/contact" method="post">
        <RevealGroup className="contact-form-fields">
          <label>
            Name
            <input name="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input name="email" type="email" required maxLength={254} />
          </label>
        </RevealGroup>
        <label>
          Subject
          <input name="subject" required maxLength={160} />
        </label>
        <label>
          Message
          <textarea name="message" rows={6} required maxLength={5000} />
        </label>
        <button className="button button-primary" type="submit">
          Send message <span>→</span>
        </button>
        <p className="mono form-note">
          FORM STATUS: STUB · NO MESSAGE STORAGE CONFIGURED
        </p>
      </form>
      <div className="direct-contact">
        {profile.email && (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        )}
        {profile.phone && <a href={`tel:${profile.phone}`}>{profile.phone}</a>}
      </div>
    </div>
  );
}
