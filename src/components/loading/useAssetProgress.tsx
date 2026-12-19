"use client";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { useSceneStore } from "@/components/three/useSceneStore";

const ProgressReporter = dynamic(() => import("./ProgressReporter"), {
  ssr: false,
});
export function useAssetProgress() {
  const threeProgress = useSceneStore((state) => state.loadProgress);
  const [readiness, setReadiness] = useState(0);
  useEffect(() => {
    let alive = true;
    const fonts =
      "fonts" in document
        ? document.fonts.ready.then(() => 1)
        : Promise.resolve(1);
    const images = Promise.all(
      Array.from(document.images).map((image) =>
        image.complete
          ? Promise.resolve(1)
          : new Promise<number>((resolve) => {
              image.addEventListener("load", () => resolve(1), { once: true });
              image.addEventListener("error", () => resolve(1), { once: true });
              window.setTimeout(() => resolve(1), 2500);
            }),
      ),
    );
    Promise.all([fonts, images]).then(() => {
      if (alive) setReadiness(100);
    });
    return () => {
      alive = false;
    };
  }, []);
  const progress = useMemo(
    () => Math.round(threeProgress * 0.7 + readiness * 0.3),
    [threeProgress, readiness],
  );
  return { progress, reporter: <ProgressReporter /> };
}
