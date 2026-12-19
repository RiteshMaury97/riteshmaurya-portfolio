"use client";
import { useSceneStore } from "@/components/three/useSceneStore";
export function ThemeToggle() {
  const setTheme = useSceneStore((state) => state.setTheme);
  return (
    <button
      className="theme-toggle mono"
      aria-label="Toggle color theme"
      onClick={() => {
        const next = document.documentElement.classList.contains("light")
          ? "dark"
          : "light";
        document.documentElement.classList.toggle("light", next === "light");
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage is optional */
        }
        setTheme(next);
      }}
    >
      THEME / <span aria-hidden="true">◐</span>
    </button>
  );
}
