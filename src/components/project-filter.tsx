"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/types";
import { Reveal } from "@/components/motion/Reveal";
const filters = ["ALL", "LIVE", "IN PROGRESS", "HACKATHON"] as const;
export function ProjectFilter() {
  const [active, setActive] = useState<(typeof filters)[number]>("ALL");
  const visible =
    active === "ALL"
      ? projects
      : projects.filter(
          (project) => project.status === (active as ProjectStatus),
        );
  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter projects">
        {filters.map((filter, index) => (
          <Reveal key={filter} order={index}>
            <button
              type="button"
              className={`filter-button mono ${active === filter ? "active" : ""}`}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          </Reveal>
        ))}
      </div>
      <div className="project-grid">
        {visible.map((p, i) => (
          <Reveal key={p.slug} order={i} className="hud-card" role="article">
            <div className="card-meta mono">
              <span>PRJ.{String(i + 1).padStart(2, "0")}</span>
              <span className="status">{p.status}</span>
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
              {p.live === "#" ? (
                <span className="todo mono">LIVE: TODO</span>
              ) : (
                <a href={p.live} target="_blank" rel="noreferrer">
                  LIVE
                </a>
              )}
              {p.github === "#" ? (
                <span className="todo mono">GITHUB: TODO</span>
              ) : (
                <a href={p.github}>GITHUB</a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
