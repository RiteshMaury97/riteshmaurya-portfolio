import { create } from "zustand";

export type QualityTier = "high" | "low";
export type SceneTheme = "dark" | "light";
type SceneState = {
  activeSection: string;
  hoveredSocial: string | null;
  loadProgress: number;
  scrollProgress: number;
  theme: SceneTheme;
  quality: QualityTier;
  reducedMotion: boolean;
  bootFinished: boolean;
  setActiveSection: (value: string) => void;
  setHoveredSocial: (value: string | null) => void;
  setLoadProgress: (value: number) => void;
  setScrollProgress: (value: number) => void;
  setTheme: (value: SceneTheme) => void;
  setQuality: (value: QualityTier) => void;
  setReducedMotion: (value: boolean) => void;
  finishBoot: () => void;
};

export const useSceneStore = create<SceneState>((set) => ({
  activeSection: "hero",
  hoveredSocial: null,
  loadProgress: 0,
  scrollProgress: 0,
  theme: "dark",
  quality: "high",
  reducedMotion: false,
  bootFinished: false,
  setActiveSection: (activeSection) => set({ activeSection }),
  setHoveredSocial: (hoveredSocial) => set({ hoveredSocial }),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setTheme: (theme) => set({ theme }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  finishBoot: () => set({ bootFinished: true }),
}));
