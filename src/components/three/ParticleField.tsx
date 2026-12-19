"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig } from "@/lib/animation/constants";
import { useSceneStore } from "./useSceneStore";

export function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const quality = useSceneStore((state) => state.quality);
  const theme = useSceneStore((state) => state.theme);
  const count =
    quality === "high" ? sceneConfig.particles.high : sceneConfig.particles.low;
  const [positions, phases] = useMemo(() => {
    const values = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    const sample = (seed: number) => {
      const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
      return value - Math.floor(value);
    };
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (sample(i * 4 + 1) - 0.5) * 18;
      values[i * 3 + 1] = (sample(i * 4 + 2) - 0.5) * 12;
      values[i * 3 + 2] = -1 - sample(i * 4 + 3) * 9;
      offsets[i] = sample(i * 4 + 4) * Math.PI * 2;
    }
    return [values, offsets];
  }, [count]);
  const pointer = useRef(new THREE.Vector2());
  const cyan = sceneConfig.palette.dark.cyan;
  const reducedMotion = useSceneStore((state) => state.reducedMotion);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);
  const priorScroll = useRef(scrollProgress);
  const particleColor = useRef<THREE.PointsMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.set(
        event.clientX / window.innerWidth - 0.5,
        0.5 - event.clientY / window.innerHeight,
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }, delta) => {
    targetColor.set(
      theme === "dark"
        ? sceneConfig.palette.dark.cyan
        : sceneConfig.palette.light.cyan,
    );
    if (particleColor.current)
      particleColor.current.color.lerp(targetColor, 1 - Math.exp(-delta * 9));
    const scrollVelocity =
      Math.abs(scrollProgress - priorScroll.current) / Math.max(delta, 0.001);
    priorScroll.current = scrollProgress;
    if (points.current)
      points.current.scale.y +=
        (1 + Math.min(0.12, scrollVelocity * 0.008) - points.current.scale.y) *
        Math.min(1, delta * 5);
    const geometry = points.current?.geometry;
    const attribute = geometry?.getAttribute("position");
    if (!attribute || reducedMotion) return;
    const array = attribute.array as Float32Array;
    const time = clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      const ix = i * 3;
      array[ix + 1] +=
        Math.sin(time * sceneConfig.particleDrift + phases[i]) * delta * 0.008;
      array[ix] +=
        (pointer.current.x * sceneConfig.particleCursorPull -
          array[ix] * 0.0004) *
        delta;
      if (array[ix + 1] > 6) array[ix + 1] = -6;
      if (array[ix + 1] < -6) array[ix + 1] = 6;
    }
    attribute.needsUpdate = true;
  });
  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={particleColor}
        color={cyan}
        size={0.017}
        transparent
        opacity={0.58}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
