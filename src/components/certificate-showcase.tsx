"use client";
import { useMemo, useState } from "react";
import { certificates } from "@/data/certificates";
import { Reveal } from "@/components/motion/Reveal";
import { motion } from "motion/react";
export function CertificateShowcase() {
  const issuers = useMemo(
    () => [...new Set(certificates.map((item) => item.issuer))],
    [],
  );
  const [issuer, setIssuer] = useState("ALL");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const filtered = certificates
    .map((cert, index) => ({ cert, index }))
    .filter(({ cert }) => issuer === "ALL" || cert.issuer === issuer);
  const shown = expanded ? filtered : filtered.slice(0, 4);
  return (
    <>
      <div className="certificate-controls">
        <label className="mono" htmlFor="issuer-filter">
          FILTER ISSUER
        </label>
        <select
          id="issuer-filter"
          value={issuer}
          onChange={(event) => setIssuer(event.target.value)}
        >
          <option value="ALL">All issuers</option>
          {issuers.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <div className="certificate-grid">
        {shown.map(({ cert, index }) => (
          <Reveal key={index} order={index}>
            <button
              type="button"
              className="hud-card certificate-button"
              onClick={() => setActive(index)}
              aria-label={`Preview certificate: ${cert.title}`}
            >
              <div className="card-meta mono">
                <span>CERT.{String(index + 1).padStart(2, "0")}</span>
                <span>◈</span>
              </div>
              <h3>{cert.title}</h3>
              <p>
                {cert.issuer} · {cert.date}
              </p>
              <span className="todo mono">OPEN PREVIEW ↗</span>
            </button>
          </Reveal>
        ))}
      </div>
      {filtered.length > 4 && (
        <button
          className="text-link mono show-more"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "SHOW LESS ↑" : "SHOW MORE ↓"}
        </button>
      )}
      {active !== null && (
        <motion.div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActive(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.section
            className="certificate-modal hud-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-title"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              className="modal-close mono"
              onClick={() => setActive(null)}
              aria-label="Close certificate preview"
            >
              CLOSE ×
            </button>
            <div className="certificate-preview">
              <span className="mono">
                CREDENTIAL PREVIEW //{" "}
                {certificates[active].issuer.toUpperCase()}
              </span>
              <div className="preview-seal">◈</div>
              <h2 id="certificate-title">{certificates[active].title}</h2>
              <p>{certificates[active].issuer}</p>
              <span className="mono">
                ISSUED {certificates[active].date}
                {certificates[active].expires
                  ? ` · EXPIRES ${certificates[active].expires}`
                  : ""}
              </span>
            </div>
            <div className="modal-links">
              <a
                className="text-link mono"
                href={certificates[active].credentialUrl}
              >
                CREDENTIAL URL ↗
              </a>
              <a
                className="text-link mono"
                href={certificates[active].verifiedUrl}
              >
                VERIFIED LINK ↗
              </a>
            </div>
          </motion.section>
        </motion.div>
      )}
    </>
  );
}
