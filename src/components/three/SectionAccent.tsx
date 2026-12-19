"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneStore } from "./useSceneStore";
import { socials } from "@/data/socials";
import { sceneConfig } from "@/lib/animation/constants";

export function SectionAccent() {
  const group = useRef<THREE.Group>(null);
  const section = useSceneStore((state) => state.activeSection);
  const theme = useSceneStore((state) => state.theme);
  const reduced = useSceneStore((state) => state.reducedMotion);
  const hoveredSocial = useSceneStore((state) => state.hoveredSocial);
  const targetColor = useRef(new THREE.Color());
  useFrame(({ clock }, delta) => {
    if (group.current && !reduced) {
      group.current.rotation.y += delta * 0.16;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.22) * 0.12;
    }
    group.current?.traverse((object) => {
      const rawMaterial = (object as THREE.Mesh).material;
      if (!rawMaterial) return;
      (Array.isArray(rawMaterial) ? rawMaterial : [rawMaterial]).forEach(
        (material) => {
          if (
            !("color" in material) ||
            !(material.color instanceof THREE.Color)
          )
            return;
          const role =
            (material.userData.paletteRole as
              | "primary"
              | "secondary"
              | undefined) ??
            (material.color.g < 0.7 ? "secondary" : "primary");
          material.userData.paletteRole = role;
          const target =
            theme === "dark"
              ? role === "secondary"
                ? sceneConfig.palette.dark.amber
                : sceneConfig.palette.dark.cyan
              : role === "secondary"
                ? sceneConfig.palette.light.amber
                : sceneConfig.palette.light.cyan;
          targetColor.current.set(target);
          material.color.lerp(targetColor.current, 1 - Math.exp(-delta * 9));
        },
      );
    });
  });
  if (["hero", "resume"].includes(section)) return null;
  const color = sceneConfig.palette.dark.cyan;
  const amber = sceneConfig.palette.dark.amber;
  const about = section === "about";
  const skills = section === "skills" || section === "github";
  const ambassador = section === "ambassador";
  const certificates = section === "certificates";
  const badges = section === "badges";
  const network = section === "social";
  const projects = section === "projects";
  const contact = section === "contact";
  return (
    <group ref={group} position={[-3.35, 1.15, -2.9]} scale={0.34}>
      {about && (
        <>
          <mesh>
            <torusGeometry args={[1, 0.025, 6, 64]} />
            <meshBasicMaterial color={color} />
          </mesh>
          {Array.from({ length: 16 }, (_, i) => (
            <mesh
              key={i}
              position={[
                Math.cos((i * Math.PI) / 8),
                Math.sin((i * Math.PI) / 8),
                0,
              ]}
              rotation={[0, 0, (i * Math.PI) / 8]}
            >
              <boxGeometry args={[i % 2 ? 0.07 : 0.13, 0.018, 0.018]} />
              <meshBasicMaterial color={amber} />
            </mesh>
          ))}
        </>
      )}
      {skills && (
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh
              key={i}
              position={[
                Math.cos((i * Math.PI * 2) / 7) * 1.2,
                Math.sin((i * Math.PI * 2) / 7) * 1.2,
                Math.sin(i) * 0.25,
              ]}
            >
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshBasicMaterial color={i % 2 ? amber : color} />
            </mesh>
          ))}
          <mesh>
            <icosahedronGeometry args={[0.6, 1]} />
            <meshBasicMaterial
              color={color}
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>
        </>
      )}
      {ambassador &&
        [0, 1, 2].map((i) => (
          <mesh
            key={i}
            position={[0, (i - 1) * 0.48, i * 0.05]}
            rotation={[0, 0, Math.PI / 6]}
          >
            <cylinderGeometry
              args={[0.75 - i * 0.08, 0.75 - i * 0.08, 0.16, 6]}
            />
            <meshBasicMaterial
              color={i === 1 ? amber : color}
              wireframe
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      {certificates && (
        <>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              position={[0, (i - 1) * 0.27, i * 0.22]}
              rotation={[0.1 * i, 0.28 * (i - 1), 0]}
            >
              <boxGeometry args={[1.65, 1.05, 0.025]} />
              <meshBasicMaterial
                color={i === 1 ? amber : color}
                wireframe
                transparent
                opacity={0.65}
              />
            </mesh>
          ))}
        </>
      )}
      {badges && (
        <>
          <mesh rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.9, 0.9, 0.18, 6]} />
            <meshBasicMaterial color={color} wireframe />
          </mesh>
          <mesh>
            <torusGeometry args={[0.65, 0.025, 5, 48]} />
            <meshBasicMaterial color={amber} />
          </mesh>
        </>
      )}
      {network && (
        <>
          {socials.map((social, i) => (
            <mesh
              key={social.id}
              position={[
                ((i % 8) - 3.5) * 0.34,
                (1 - Math.floor(i / 8)) * 0.34,
                0,
              ]}
              scale={hoveredSocial === social.id ? 1.8 : 1}
            >
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshBasicMaterial
                color={hoveredSocial === social.id ? amber : color}
              />
            </mesh>
          ))}
          <mesh>
            <icosahedronGeometry args={[0.55, 1]} />
            <meshBasicMaterial
              color={amber}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </>
      )}
      {projects && (
        <>
          <mesh>
            <boxGeometry args={[1.3, 1.3, 1.3]} />
            <meshBasicMaterial color={color} wireframe />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <boxGeometry args={[0.82, 0.82, 0.82]} />
            <meshBasicMaterial
              color={amber}
              wireframe
              transparent
              opacity={0.6}
            />
          </mesh>
        </>
      )}
      {contact && (
        <>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 1.4, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <sphereGeometry args={[0.28, 12, 12]} />
            <meshBasicMaterial color={amber} wireframe />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <torusGeometry args={[0.55, 0.025, 5, 48]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </>
      )}
    </group>
  );
}
