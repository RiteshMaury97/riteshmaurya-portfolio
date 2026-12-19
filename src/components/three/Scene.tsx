"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { sceneConfig } from "@/lib/animation/constants";
import { useSceneStore } from "./useSceneStore";
import { CyborgCore } from "./CyborgCore";
import { ParticleField } from "./ParticleField";
import { GridFloor } from "./GridFloor";
import { CircuitLines } from "./CircuitLines";
import { SectionAccent } from "./SectionAccent";

function SceneLighting() {
  const theme = useSceneStore((state) => state.theme);
  const light = useRef<THREE.PointLight>(null);
  const targetColor = useMemo(() => new THREE.Color(), []);
  useFrame(() => {
    targetColor.set(
      theme === "dark"
        ? sceneConfig.palette.dark.cyan
        : sceneConfig.palette.light.cyan,
    );
    light.current?.color.lerp(targetColor, 0.12);
  });
  return (
    <pointLight
      ref={light}
      position={[3, 2, 4]}
      intensity={1.2}
      color={sceneConfig.palette.dark.cyan}
    />
  );
}

function CameraRig() {
  const active = useSceneStore((state) => state.activeSection);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);
  const reduced = useSceneStore((state) => state.reducedMotion);
  const progress = useRef(0);
  useEffect(() => {
    const section = [
      "hero",
      "about",
      "skills",
      "ambassador",
      "certificates",
      "badges",
      "github",
      "social",
      "projects",
      "contact",
    ].indexOf(active);
    progress.current = Math.max(0, section) / 10;
  }, [active]);
  useFrame(({ camera }) => {
    if (!reduced) {
      camera.position.y +=
        (0.1 - scrollProgress * 0.4 - camera.position.y) * 0.025;
      camera.position.x += (progress.current * 0.12 - camera.position.x) * 0.02;
      camera.lookAt(0, 0, -2);
    }
  });
  return null;
}

export default function Scene({ active = true }: { active?: boolean }) {
  const setQuality = useSceneStore((state) => state.setQuality);
  const quality = useSceneStore((state) => state.quality);
  const reducedMotion = useSceneStore((state) => state.reducedMotion);
  useEffect(() => {
    const data = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const low =
      navigator.hardwareConcurrency < 6 ||
      (data.deviceMemory ?? 8) <= 4 ||
      data.connection?.saveData === true ||
      window.innerWidth < 600;
    setQuality(low ? "low" : "high");
  }, [setQuality]);
  return (
    <Canvas
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      dpr={quality === "high" ? [1, sceneConfig.maxDpr] : 1}
      camera={{ position: [0, 0.1, 8], fov: quality === "low" ? 58 : 50 }}
      gl={{
        alpha: true,
        antialias: quality === "high",
        powerPreference: "low-power",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color(0x000000), 0);
      }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <SceneLighting />
        <GridFloor />
        <ParticleField />
        <CyborgCore />
        <CircuitLines />
        <SectionAccent />
        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
