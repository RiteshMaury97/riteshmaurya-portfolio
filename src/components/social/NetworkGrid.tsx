"use client";
import { socials, showConfiguredOnly } from "@/data/socials";
import { Reveal } from "@/components/motion/Reveal";
import { useSceneStore } from "@/components/three/useSceneStore";
export function NetworkGrid({ compact = false }: { compact?: boolean }) {
  const setHoveredSocial = useSceneStore((state) => state.setHoveredSocial);
  return (
    <div className={`network ${compact ? "network-compact" : ""}`}>
      {socials
        .filter((social) => !showConfiguredOnly || social.url !== "#")
        .map((social, index) => (
          <Reveal
            key={social.id}
            order={index}
            delay={
              Math.hypot((index % 8) - 3.5, Math.floor(index / 8) - 1) * 0.035
            }
          >
            <a
              className="network-tile mono"
              href={social.url}
              aria-label={`${social.label}: ${social.handle}`}
              title={social.label}
              onPointerEnter={() => setHoveredSocial(social.id)}
              onPointerLeave={() => setHoveredSocial(null)}
              onFocus={() => setHoveredSocial(social.id)}
              onBlur={() => setHoveredSocial(null)}
            >
              <span>{social.icon}</span>
              {!compact && <small>{social.label}</small>}
            </a>
          </Reveal>
        ))}
    </div>
  );
}
