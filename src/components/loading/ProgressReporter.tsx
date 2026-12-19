"use client";
import { useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { useSceneStore } from "@/components/three/useSceneStore";
export default function ProgressReporter() {
  const { progress, active } = useProgress();
  const setLoadProgress = useSceneStore((state) => state.setLoadProgress);
  useEffect(() => {
    setLoadProgress(active ? progress : 100);
  }, [active, progress, setLoadProgress]);
  return null;
}
