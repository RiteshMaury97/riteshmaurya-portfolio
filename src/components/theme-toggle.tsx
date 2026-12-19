"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import { useSceneStore } from "@/components/three/useSceneStore";

type TransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function ThemeToggle() {
  const setTheme = useSceneStore((state) => state.setTheme);
  const [switching, setSwitching] = useState(false);
  const isLight =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("light");
  return (
    <button
      className={`theme-toggle mono${switching ? " is-switching" : ""}`}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      aria-pressed={isLight}
      onClick={(event) => {
        const next = document.documentElement.classList.contains("light")
          ? "dark"
          : "light";
        const root = document.documentElement;
        const bounds = event.currentTarget.getBoundingClientRect();
        root.style.setProperty(
          "--theme-x",
          `${bounds.left + bounds.width / 2}px`,
        );
        root.style.setProperty(
          "--theme-y",
          `${bounds.top + bounds.height / 2}px`,
        );
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const apply = () => {
          flushSync(() => {
            root.classList.toggle("light", next === "light");
            root.classList.toggle("dark", next === "dark");
            setTheme(next);
          });
        };
        setSwitching(true);
        window.setTimeout(() => setSwitching(false), 500);
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage is optional */
        }
        const transitionDocument = document as TransitionDocument;
        if (!reduced && transitionDocument.startViewTransition) {
          transitionDocument.startViewTransition(apply);
        } else if (!reduced) {
          root.classList.add("theme-transitioning");
          apply();
          window.setTimeout(
            () => root.classList.remove("theme-transitioning"),
            600,
          );
        } else {
          apply();
        }
        const pageColor = getComputedStyle(root)
          .getPropertyValue("--bg")
          .trim();
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute("content", pageColor);
      }}
    >
      THEME /{" "}
      <svg
        className={`theme-icon${isLight ? " is-hidden" : ""}`}
        aria-hidden="true"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
      </svg>
      <svg
        className={`theme-icon${isLight ? "" : " is-hidden"}`}
        aria-hidden="true"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    </button>
  );
}
