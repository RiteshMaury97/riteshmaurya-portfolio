"use client";
import dynamic from "next/dynamic";
import { Component, Suspense, useEffect, useRef } from "react";
import { useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useSceneStore } from "./useSceneStore";
import { useReducedMotionPreference } from "@/components/motion/useReducedMotion";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true" />,
});
class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.setState({ failed: true });
  }
  render() {
    return this.state.failed ? (
      <div className="scene-css-fallback" aria-hidden="true" />
    ) : (
      this.props.children
    );
  }
}
export function CanvasHost() {
  useReducedMotionPreference();
  const pathname = usePathname();
  const [active, setActiveRender] = useState(true);
  const [routeChanging, setRouteChanging] = useState(false);
  const firstPath = useRef(true);
  const setActive = useSceneStore((state) => state.setActiveSection);
  const setScrollProgress = useSceneStore((state) => state.setScrollProgress);
  const setTheme = useSceneStore((state) => state.setTheme);
  const bootFinished = useSceneStore((state) => state.bootFinished);
  useEffect(() => {
    setActive(pathname === "/" ? "hero" : pathname.slice(1));
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    setRouteChanging(true);
    document.body.classList.add("route-changing");
    const timer = window.setTimeout(() => {
      setRouteChanging(false);
      document.body.classList.remove("route-changing");
    }, 520);
    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("route-changing");
    };
  }, [pathname, setActive]);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scene-section], #top"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries
          .filter((item) => item.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (entry)
          setActive(
            entry.target.id === "top"
              ? "hero"
              : ((entry.target as HTMLElement).dataset.sceneSection ?? "hero"),
          );
      },
      { threshold: [0.2, 0.45, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname, setActive]);
  useEffect(() => {
    const onScroll = () => {
      const progress =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(progress),
      );
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, setScrollProgress]);
  useEffect(() => {
    const update = () =>
      setActiveRender(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    update();
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("light") ? "light" : "dark",
    );
  }, [setTheme]);
  useEffect(() => {
    if (bootFinished) document.body.classList.add("boot-ready");
  }, [bootFinished]);
  useEffect(() => {
    let previous: HTMLElement | null = null;
    const track = (event: PointerEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(".hud-card")
          : null;
      if (previous && previous !== target) {
        previous.style.removeProperty("--mx");
        previous.style.removeProperty("--my");
      }
      previous = target;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty(
        "--mx",
        `${((event.clientX - rect.left) / rect.width) * 100}%`,
      );
      target.style.setProperty(
        "--my",
        `${((event.clientY - rect.top) / rect.height) * 100}%`,
      );
    };
    window.addEventListener("pointermove", track, { passive: true });
    return () => window.removeEventListener("pointermove", track);
  }, []);
  return (
    <div
      className={`canvas-host ${routeChanging ? "route-changing" : ""}`}
      aria-hidden="true"
    >
      <div className="scene-css-fallback" />
      <SceneBoundary>
        <Suspense fallback={<div className="scene-fallback" />}>
          <Scene active={active} />
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
