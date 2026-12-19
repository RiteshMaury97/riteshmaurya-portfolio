import { ImageResponse } from "next/og";
import { sceneConfig } from "@/lib/animation/constants";
export const alt = "Ritesh Maurya — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        backgroundColor: sceneConfig.palette.dark.base,
        color: sceneConfig.palette.dark.text,
        fontFamily: "sans-serif",
        backgroundImage: `linear-gradient(90deg,${sceneConfig.palette.dark.line} 1px,transparent 1px),linear-gradient(${sceneConfig.palette.dark.line} 1px,transparent 1px)`,
        backgroundSize: "48px 48px",
      }}
    >
      <div
        style={{
          color: sceneConfig.palette.dark.cyan,
          fontSize: 22,
          fontFamily: "monospace",
        }}
      >
        SYS.01 // IDENTITY
      </div>
      <div
        style={{
          fontSize: 112,
          fontWeight: 700,
          letterSpacing: -8,
          marginTop: 35,
        }}
      >
        Ritesh Maurya
      </div>
      <div
        style={{
          fontSize: 32,
          color: sceneConfig.palette.dark.muted,
          marginTop: 20,
        }}
      >
        Full-Stack Developer
      </div>
    </div>,
    size,
  );
}
