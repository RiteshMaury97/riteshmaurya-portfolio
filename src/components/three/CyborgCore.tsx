"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig, timeline } from "@/lib/animation/constants";
import { useSceneStore } from "./useSceneStore";
import { scanFragmentShader, scanVertexShader } from "./shaders/scan";

const fragmentTargets: [number, number, number][] = Array.from(
  { length: 9 },
  (_, index) => [
    Math.cos(index * 0.7) * 1.05,
    Math.sin(index * 1.9) * 0.9,
    Math.sin(index) * 0.35,
  ],
);

export function CyborgCore() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringGroups = useRef<(THREE.Group | null)[]>([]);
  const pointer = useRef(new THREE.Vector2());
  const reducedMotion = useSceneStore((state) => state.reducedMotion);
  const activeSection = useSceneStore((state) => state.activeSection);
  const bootFinished = useSceneStore((state) => state.bootFinished);
  const assemblyStart = useRef<number | null>(null);
  const theme = useSceneStore((state) => state.theme);
  const quality = useSceneStore((state) => state.quality);
  const scanMaterial = useRef<THREE.ShaderMaterial>(null);
  const fragmentMeshes = useRef<(THREE.Mesh | null)[]>([]);
  const wireMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const wireGeometry = useRef<THREE.IcosahedronGeometry>(null);
  const coreMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const ringMaterials = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const satelliteMaterials = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const { size } = useThree();
  useEffect(() => {
    assemblyStart.current = null;
  }, [activeSection]);
  const scanColor = useMemo(() => new THREE.Color(), []);
  const scanUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColor: { value: scanColor } }),
    [scanColor],
  );
  const targetCyan = useMemo(
    () =>
      new THREE.Color(
        theme === "dark"
          ? sceneConfig.palette.dark.cyan
          : sceneConfig.palette.light.cyan,
      ),
    [theme],
  );
  const targetAmber = useMemo(
    () =>
      new THREE.Color(
        theme === "dark"
          ? sceneConfig.palette.dark.amber
          : sceneConfig.palette.light.amber,
      ),
    [theme],
  );
  const targetTertiary = useMemo(
    () =>
      new THREE.Color(
        theme === "dark"
          ? sceneConfig.palette.dark.tertiary
          : sceneConfig.palette.light.cyan,
      ),
    [theme],
  );
  useEffect(() => {
    const move = (event: PointerEvent) =>
      pointer.current.set(
        event.clientX / window.innerWidth - 0.5,
        0.5 - event.clientY / window.innerHeight,
      );
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useFrame(({ clock }, delta) => {
    const colorStep = 1 - Math.exp(-delta * 9);
    if (wireMaterial.current)
      wireMaterial.current.color.lerp(targetCyan, colorStep);
    if (coreMaterial.current) {
      coreMaterial.current.color.lerp(targetAmber, colorStep);
      coreMaterial.current.emissive.lerp(targetAmber, colorStep);
    }
    ringMaterials.current.forEach((material, index) => {
      if (material)
        material.color.lerp(
          index === 0 ? targetCyan : index === 1 ? targetAmber : targetTertiary,
          colorStep,
        );
    });
    satelliteMaterials.current.forEach((material, index) => {
      if (material)
        material.color.lerp(index === 1 ? targetAmber : targetCyan, colorStep);
    });
    fragmentMeshes.current.forEach((mesh) => {
      const material = mesh?.material as THREE.MeshStandardMaterial | undefined;
      if (material) material.color.lerp(targetCyan, colorStep);
    });
    if (scanMaterial.current) {
      scanMaterial.current.uniforms.uTime.value = reducedMotion
        ? 0
        : clock.elapsedTime;
      scanColor.lerp(targetCyan, colorStep);
    }
    if (!group.current || !core.current) return;
    const t = clock.elapsedTime;
    group.current.position.x =
      size.width < 600 ? 0 : size.width < 900 ? 0.6 : 2.3;
    if (!bootFinished) return;
    if (assemblyStart.current === null) assemblyStart.current = t;
    if (reducedMotion) {
      ringGroups.current.forEach((ring) => {
        if (ring) ring.rotation.z = 0;
      });
      ringMaterials.current.forEach((material, index) => {
        if (material) material.opacity = index === 1 ? 0.82 : 0.94;
      });
      if (wireMaterial.current) wireMaterial.current.opacity = 0.28;
      if (wireGeometry.current) {
        const total =
          wireGeometry.current.index?.count ??
          wireGeometry.current.attributes.position?.count ??
          0;
        wireGeometry.current.setDrawRange(0, total);
      }
      fragmentMeshes.current.forEach((mesh) => {
        if (mesh) (mesh.material as THREE.MeshStandardMaterial).opacity = 0.72;
      });
      return;
    }
    const elapsed = t - assemblyStart.current;
    const ringStarts = [
      timeline.hudGridAndFirstRing,
      timeline.hudOuterRingsAndWireframe,
      timeline.hudOuterRingsAndWireframe,
    ];
    const ringSpeeds = [0.045, -0.032, 0.022];
    ringGroups.current.forEach((ring, index) => {
      if (!ring) return;
      const progress = Math.max(
        0,
        Math.min(1, (elapsed - (ringStarts[index] ?? 0)) / 0.7),
      );
      ring.rotation.z += (ringSpeeds[index] ?? 0) * delta;
      const material = ringMaterials.current[index];
      if (material)
        material.opacity =
          progress * (theme === "light" ? 1 : index === 1 ? 0.72 : 0.86);
    });
    const wireProgress = Math.max(
      0,
      Math.min(1, (elapsed - timeline.hudOuterRingsAndWireframe) / 0.65),
    );
    if (wireMaterial.current) {
      wireMaterial.current.opacity =
        wireProgress * (theme === "light" ? 0.4 : 0.33);
    }
    if (wireGeometry.current) {
      const total =
        wireGeometry.current.index?.count ??
        wireGeometry.current.attributes.position?.count ??
        0;
      wireGeometry.current.setDrawRange(0, Math.floor(total * wireProgress));
    }
    group.current.rotation.y +=
      (pointer.current.x * 0.18 - group.current.rotation.y) * delta * 1.4;
    group.current.rotation.x +=
      (pointer.current.y * 0.14 - group.current.rotation.x) * delta * 1.4;
    group.current.rotation.z = Math.sin(t * sceneConfig.coreSway) * 0.035;
    core.current.scale.setScalar(
      0.38 + (Math.sin(t * sceneConfig.corePulse) + 1) * 0.035,
    );
    const assembly = Math.min(
      1,
      Math.max(
        0,
        (t - assemblyStart.current - timeline.hudOuterRingsAndWireframe) / 1.15,
      ),
    );
    for (let index = 0; index < fragmentMeshes.current.length; index += 1) {
      const mesh = fragmentMeshes.current[index];
      const target = fragmentTargets[index];
      if (mesh && target) {
        const markerProgress = Math.max(
          0,
          Math.min(1, (elapsed - timeline.hudMarkers - index * 0.075) / 0.2),
        );
        mesh.position.x +=
          (target[0] - mesh.position.x) *
          Math.min(1, delta * (2.4 + assembly * 5));
        mesh.position.y +=
          (target[1] - mesh.position.y) *
          Math.min(1, delta * (2.4 + assembly * 5));
        mesh.position.z +=
          (target[2] - mesh.position.z) *
          Math.min(1, delta * (2.4 + assembly * 5));
        mesh.scale.setScalar((0.18 + assembly * 0.82) * markerProgress);
        (mesh.material as THREE.MeshStandardMaterial).opacity =
          markerProgress * 0.72;
      }
    }
  });
  return (
    <group
      ref={group}
      position={[2.3, 0.05, 0]}
      onPointerMove={(event) =>
        pointer.current.set(event.pointer.x, event.pointer.y)
      }
    >
      <mesh renderOrder={7}>
        <icosahedronGeometry
          ref={wireGeometry}
          args={[0.8, quality === "low" ? 0 : 1]}
        />
        <meshStandardMaterial
          ref={wireMaterial}
          color={sceneConfig.palette.dark.cyan}
          wireframe
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <mesh scale={1.012} renderOrder={6}>
        <icosahedronGeometry args={[0.8, quality === "low" ? 0 : 1]} />
        <shaderMaterial
          ref={scanMaterial}
          uniforms={scanUniforms}
          vertexShader={scanVertexShader}
          fragmentShader={scanFragmentShader}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={core} renderOrder={2}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          ref={coreMaterial}
          color={sceneConfig.palette.dark.amber}
          emissive={sceneConfig.palette.dark.amber}
          emissiveIntensity={1.6}
          metalness={0.35}
          roughness={0.3}
        />
      </mesh>
      {[1.12, 1.32, 1.5].map((radius, index) => (
        <group
          key={radius}
          ref={(ring) => {
            ringGroups.current[index] = ring;
          }}
          rotation={[
            [Math.PI / 10, Math.PI / 3, Math.PI * 0.58][index] ?? 0,
            [0, Math.PI / 5, -Math.PI / 7][index] ?? 0,
            0,
          ]}
          renderOrder={3 + index}
        >
          <mesh renderOrder={3 + index}>
            <torusGeometry
              args={[
                radius,
                index === 1
                  ? theme === "light"
                    ? 0.012
                    : 0.008
                  : theme === "light"
                    ? 0.014
                    : 0.01,
                quality === "low" ? 3 : 4,
                quality === "low" ? 40 : 72,
              ]}
            />
            <meshBasicMaterial
              ref={(material) => {
                ringMaterials.current[index] = material;
              }}
              color={
                index === 1
                  ? sceneConfig.palette.dark.amber
                  : index === 2
                    ? sceneConfig.palette.dark.tertiary
                    : sceneConfig.palette.dark.cyan
              }
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[radius, 0, 0]} renderOrder={5 + index}>
            <icosahedronGeometry args={[index === 1 ? 0.035 : 0.045, 0]} />
            <meshBasicMaterial
              color={
                index === 1
                  ? sceneConfig.palette.dark.amber
                  : sceneConfig.palette.dark.cyan
              }
              ref={(material) => {
                satelliteMaterials.current[index] = material;
              }}
              transparent
              opacity={0.9}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
      {fragmentTargets.map((target, index) => (
        <mesh
          ref={(mesh) => {
            fragmentMeshes.current[index] = mesh;
          }}
          key={index}
          position={
            reducedMotion
              ? target
              : [target[0] * 1.8, target[1] * 1.8, target[2] + 1.2]
          }
          rotation={[index, index * 0.4, 0]}
          scale={reducedMotion ? 1 : 0.18}
        >
          <tetrahedronGeometry args={[0.085 + (index % 3) * 0.025, 0]} />
          <meshStandardMaterial
            color={
              theme === "dark"
                ? sceneConfig.palette.dark.cyan
                : sceneConfig.palette.light.cyan
            }
            wireframe
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}
