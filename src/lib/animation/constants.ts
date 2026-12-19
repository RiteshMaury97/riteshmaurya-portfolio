export const timeline = {
  navbar: 0.15,
  core: 0.4,
  heroLabel: 0.6,
  heroName: 0.8,
  heroRole: 1.1,
  heroActions: 1.3,
  heroHint: 1.6,
  hudFrame: 0,
  hudGridAndFirstRing: 0.2,
  hudOuterRingsAndWireframe: 0.35,
  hudLogo: 0.55,
  hudLogoScan: 0.92,
  hudSubject: 0.8,
  hudStatus: 0.95,
  hudCoordinates: 1.15,
  hudLocation: 1.3,
  hudMarkers: 1.5,
  sectionStep: 0.12,
  itemStagger: 0.075,
} as const;

export const motionTokens = {
  enter: 0.64,
  hover: 0.2,
  ease: [0.16, 1, 0.3, 1] as const,
  stagger: timeline.itemStagger,
} as const;

export const sceneConfig = {
  palette: {
    dark: {
      cyan: "#18e6ff",
      soft: "#7af0ff",
      amber: "#ff7a1a",
      tertiary: "#c44dff",
      hot: "#ff3d8b",
      success: "#5cff9d",
      glow: "rgba(24,230,255,0.45)",
      base: "#070b1a",
      deep: "#040612",
      grid: "rgba(90,120,255,0.10)",
      text: "#eef3ff",
      muted: "#a7b6dd",
      line: "#243263",
    },
    light: { cyan: "#087e82", amber: "#b85c13", base: "#eef3f0" },
  },
  particles: { high: 1800, low: 420 },
  rotation: 0.08,
  corePulse: 2.1,
  coreSway: 0.25,
  particleDrift: 0.28,
  particleCursorPull: 0.012,
  themeTransition: 0.6,
  maxDpr: 1.75,
} as const;

export const bootConfig = {
  minimumMs: 1400,
  maximumMs: 3450,
  skipAfterMs: 1000,
  lineIntervalMs: 240,
  exitMs: 550,
} as const;

export const bootLog = [
  "INITIALIZING NEURAL LINK",
  "LOADING MODULES",
  "CALIBRATING INTERFACE",
  "SYNCING PROFILE",
  "ACCESS GRANTED",
] as const;
