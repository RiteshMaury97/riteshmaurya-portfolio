"use client";
import { useEffect } from "react";
import { useSceneStore } from "@/components/three/useSceneStore";

export function useReducedMotionPreference() {
  const setReducedMotion = useSceneStore((state) => state.setReducedMotion);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [setReducedMotion]);
}
