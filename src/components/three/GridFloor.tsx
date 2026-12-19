"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig, timeline } from "@/lib/animation/constants";
import { useSceneStore } from "./useSceneStore";
import { gridFragmentShader, gridVertexShader } from "./shaders/grid";
export function GridFloor() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const pulseAt = useRef(-10);
  const origin = useRef(new THREE.Vector2(0.5, 0.5));
  const currentColor = useMemo(
    () => new THREE.Color(sceneConfig.palette.dark.cyan),
    [],
  );
  const targetColor = useMemo(() => new THREE.Color(), []);
  const theme = useSceneStore((state) => state.theme);
  const reduced = useSceneStore((state) => state.reducedMotion);
  const bootFinished = useSceneStore((state) => state.bootFinished);
  const revealStart = useRef<number | null>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: -10 },
      uReveal: { value: 0 },
      uOrigin: { value: new THREE.Vector2(0.5, 0.5) },
      uColor: { value: new THREE.Color(sceneConfig.palette.dark.cyan) },
    }),
    [],
  );
  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      origin.current.set(
        event.clientX / window.innerWidth,
        1 - event.clientY / window.innerHeight,
      );
      pulseAt.current = performance.now() / 1000;
    };
    window.addEventListener("pointerdown", handleClick, { passive: true });
    return () => window.removeEventListener("pointerdown", handleClick);
  }, []);
  useFrame(({ clock }, delta) => {
    if (bootFinished && revealStart.current === null)
      revealStart.current = clock.elapsedTime;
    if (material.current) {
      if (!reduced) material.current.uniforms.uTime.value = clock.elapsedTime;
      material.current.uniforms.uReveal.value = !bootFinished
        ? 0
        : reduced
          ? 1
          : Math.max(
              0,
              Math.min(
                1,
                (clock.elapsedTime -
                  (revealStart.current ?? clock.elapsedTime) -
                  timeline.hudGridAndFirstRing) /
                  0.55,
              ),
            );
      material.current.uniforms.uPulse.value = pulseAt.current;
      material.current.uniforms.uOrigin.value.copy(origin.current);
      targetColor.set(
        theme === "dark"
          ? sceneConfig.palette.dark.cyan
          : sceneConfig.palette.light.cyan,
      );
      currentColor.lerp(targetColor, 1 - Math.exp(-delta * 9));
      material.current.uniforms.uColor.value.copy(currentColor);
    }
  });
  return (
    <mesh position={[0, 0, -5]}>
      <planeGeometry args={[24, 14]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={gridVertexShader}
        fragmentShader={gridFragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
