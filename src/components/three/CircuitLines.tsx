"use client";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useSceneStore } from "./useSceneStore";
import { sceneConfig } from "@/lib/animation/constants";

const routes: [number, number, number][] = [
  [-5.8, -2.1, -3.7],
  [-3.3, -1.1, -3.7],
  [-2.1, -1.1, -3.7],
  [-1.4, 0.1, -3.7],
  [0.4, 0.1, -3.7],
  [1.2, 1.1, -3.7],
  [3.8, 1.1, -3.7],
  [5.7, 2.1, -3.7],
];
export function CircuitLines() {
  const line = useRef<THREE.Group>(null);
  const theme = useSceneStore((state) => state.theme);
  const active = useSceneStore((state) => state.activeSection);
  const reduced = useSceneStore((state) => state.reducedMotion);
  const targetColor = useRef(new THREE.Color());
  useFrame(({ clock }) => {
    targetColor.current.set(
      theme === "dark"
        ? sceneConfig.palette.dark.cyan
        : sceneConfig.palette.light.cyan,
    );
    line.current?.traverse((object) => {
      const material = (object as THREE.Mesh).material;
      if (!material) return;
      const materials = Array.isArray(material) ? material : [material];
      materials.forEach((item) => {
        if ("color" in item && item.color instanceof THREE.Color)
          item.color.lerp(targetColor.current, 0.12);
      });
    });
    if (line.current && !reduced)
      line.current.position.x = Math.sin(clock.elapsedTime * 0.17) * 0.025;
  });
  return (
    <group ref={line}>
      {routes
        .slice(
          0,
          Math.min(
            routes.length,
            3 +
              Math.max(
                0,
                [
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
                ].indexOf(active),
              ),
          ),
        )
        .map((point, index) => (
          <mesh key={index} position={point}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color={sceneConfig.palette.dark.cyan} />
          </mesh>
        ))}
      <Line
        points={routes}
        color={sceneConfig.palette.dark.cyan}
        lineWidth={0.65}
        transparent
        opacity={0.25}
      />
    </group>
  );
}
