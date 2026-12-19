"use client";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import { useSceneStore } from "@/components/three/useSceneStore";
import { revealHidden, revealTransition, revealVisible } from "./variants";

type RevealProps = Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "variants"
> & {
  order?: number;
  delay?: number;
  once?: boolean;
};

export function Reveal({
  children,
  order = 0,
  delay = 0,
  once = true,
  ...props
}: RevealProps) {
  const reduced = useReducedMotion();
  const bootFinished = useSceneStore((state) => state.bootFinished);
  const computedDelay = delay + order * 0.075;
  return (
    <motion.div
      {...props}
      initial={reduced ? false : revealHidden}
      whileInView={bootFinished || reduced ? revealVisible : undefined}
      viewport={{ once, amount: 0.2 }}
      transition={{ ...revealTransition, delay: computedDelay }}
      style={{ ...props.style, willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
