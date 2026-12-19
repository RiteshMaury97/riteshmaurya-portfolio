"use client";
import { motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/animation/constants";
import { useSceneStore } from "@/components/three/useSceneStore";
export function SplitText({
  text,
  as = "span",
  className,
}: {
  text: string;
  as?: "span" | "h2" | "h3";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const bootFinished = useSceneStore((state) => state.bootFinished);
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView={bootFinished || reduced ? "visible" : undefined}
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reduced ? 0 : 0.025 } },
      }}
    >
      {Array.from(text).map((character, index) => (
        <motion.span
          key={`${character}-${index}`}
          className="split-word"
          variants={{
            hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: motionTokens.enter,
                ease: motionTokens.ease,
              },
            },
          }}
        >
          {character === " " ? "\u00a0" : character}
        </motion.span>
      ))}
    </Tag>
  );
}
