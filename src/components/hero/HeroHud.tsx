"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { profile, formatCoordinate } from "@/data/profile";
import { timeline } from "@/lib/animation/constants";
import { useSceneStore } from "@/components/three/useSceneStore";

const hud = profile.hud;
const latitude = formatCoordinate(hud.latitude, "latitude");
const longitude = formatCoordinate(hud.longitude, "longitude");

function useSequenceText(finalText: string, start: boolean, delay: number) {
  const reduced = useSceneStore((state) => state.reducedMotion);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (!start) {
      const reset = window.setTimeout(() => setValue(""), 0);
      return () => window.clearTimeout(reset);
    }
    if (reduced) {
      const complete = window.setTimeout(() => setValue(finalText), 0);
      return () => window.clearTimeout(complete);
    }
    const timers: number[] = [];
    const begin = window.setTimeout(() => {
      Array.from(finalText).forEach((_, index) => {
        timers.push(
          window.setTimeout(
            () => setValue(finalText.slice(0, index + 1)),
            index * 34,
          ),
        );
      });
    }, delay * 1000);
    return () => {
      window.clearTimeout(begin);
      timers.forEach(window.clearTimeout);
    };
  }, [delay, finalText, reduced, start]);
  return value;
}

export function HeroHud() {
  const pathname = usePathname();
  const bootFinished = useSceneStore((state) => state.bootFinished);
  const reduced = useSceneStore((state) => state.reducedMotion);
  const [started, setStarted] = useState(false);
  const [statusOn, setStatusOn] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [coordinateText, setCoordinateText] = useState(
    "LAT 00.0000° N   LON 000.0000° E",
  );
  const [glitchOn, setGlitchOn] = useState(false);
  const coordinateRef = useRef(coordinateText);
  const subject = useSequenceText(
    `SUBJECT: ${hud.subjectId}`,
    started,
    timeline.hudSubject,
  );
  const location = useSequenceText(
    `LOC / ${hud.locationLabel}`,
    started,
    timeline.hudLocation,
  );
  useEffect(() => {
    const timers: number[] = [];
    const reset = window.setTimeout(() => {
      setStarted(false);
      setStatusOn(false);
      setStatusText("");
      setCoordinateText("LAT 00.0000° N   LON 000.0000° E");
      if (!bootFinished || pathname !== "/") return;
      if (reduced) {
        setStarted(true);
        setStatusOn(true);
        setStatusText(hud.statusLabel);
        setCoordinateText(`LAT ${latitude}   LON ${longitude}`);
        return;
      }
      timers.push(
        window.setTimeout(() => setStarted(true), 0),
        window.setTimeout(() => setStatusOn(true), timeline.hudStatus * 1000),
        window.setTimeout(
          () => setStatusText("L!V3"),
          (timeline.hudStatus + 0.05) * 1000,
        ),
        window.setTimeout(
          () => setStatusText(hud.statusLabel),
          (timeline.hudStatus + 0.3) * 1000,
        ),
      );
    }, 0);
    return () => {
      window.clearTimeout(reset);
      timers.forEach(window.clearTimeout);
    };
  }, [bootFinished, pathname, reduced]);
  const finalCoordinates = `LAT ${latitude}   LON ${longitude}`;
  const sequenceStyle = {
    "--hud-frame-delay": `${timeline.hudFrame}s`,
    "--hud-logo-delay": `${timeline.hudLogo}s`,
    "--hud-logo-scan-delay": `${timeline.hudLogoScan}s`,
    "--hud-markers-delay": `${timeline.hudMarkers}s`,
  } as CSSProperties;
  useEffect(() => {
    coordinateRef.current = coordinateText;
  }, [coordinateText]);
  useEffect(() => {
    if (!started || reduced) return;
    let interval = 0;
    const begin = window.setTimeout(() => {
      const start = performance.now();
      interval = window.setInterval(() => {
        const amount = Math.min(1, (performance.now() - start) / 760);
        setCoordinateText(
          `LAT ${formatCoordinate(hud.latitude * amount, "latitude")}   LON ${formatCoordinate(hud.longitude * amount, "longitude")}`,
        );
        if (amount === 1) window.clearInterval(interval);
      }, 30);
    }, timeline.hudCoordinates * 1000);
    return () => {
      window.clearTimeout(begin);
      window.clearInterval(interval);
    };
  }, [reduced, started]);
  useEffect(() => {
    if (!started || reduced) return;
    let glitchTimer = 0;
    let restoreTimer = 0;
    let subjectTimer = 0;
    let subjectRestore = 0;
    let cancelled = false;
    const schedule = () => {
      glitchTimer = window.setTimeout(
        () => {
          if (cancelled) return;
          const digits = coordinateRef.current.split("");
          const indexes = digits
            .map((character, index) => (/\d/.test(character) ? index : -1))
            .filter((index) => index >= 0);
          if (indexes.length) {
            const index =
              indexes[Math.floor(Math.random() * indexes.length)] ?? 0;
            const original = digits[index] ?? "0";
            digits[index] = String((Number(original) + 1) % 10);
            const originalText = coordinateRef.current;
            setCoordinateText(digits.join(""));
            restoreTimer = window.setTimeout(
              () => setCoordinateText(originalText),
              140,
            );
          }
          schedule();
        },
        35000 + Math.random() * 20000,
      );
    };
    schedule();
    const scheduleSubject = () => {
      subjectTimer = window.setTimeout(
        () => {
          if (cancelled) return;
          setGlitchOn(true);
          subjectRestore = window.setTimeout(() => setGlitchOn(false), 170);
          scheduleSubject();
        },
        8000 + Math.random() * 4000,
      );
    };
    scheduleSubject();
    return () => {
      cancelled = true;
      window.clearTimeout(glitchTimer);
      window.clearTimeout(restoreTimer);
      window.clearTimeout(subjectTimer);
      window.clearTimeout(subjectRestore);
      setGlitchOn(false);
    };
  }, [reduced, started]);

  return (
    <div
      className="scanner"
      data-sequence={started}
      style={sequenceStyle}
      aria-label="Profile HUD"
    >
      <div className="scanner-top mono">
        <span className="hud-type" aria-label={`SUBJECT: ${hud.subjectId}`}>
          <span className={glitchOn ? "hud-glitch" : ""} aria-hidden="true">
            {glitchOn
              ? `SUBJECT: RM-0${(Number(hud.subjectId.slice(-1)) + 1) % 10}1`
              : subject}
          </span>
          <i className="hud-caret" aria-hidden="true" />
          <span
            className="hud-reserve"
            aria-hidden="true"
          >{`SUBJECT: ${hud.subjectId}`}</span>
        </span>
        <span className="hud-live" aria-label={hud.statusLabel}>
          <i
            className={`hud-live-dot ${statusOn ? "is-active" : ""}`}
            aria-hidden="true"
          />
          <span className="hud-live-word" aria-hidden="true">
            {statusText}
          </span>
          <span className="hud-reserve" aria-hidden="true">
            {hud.statusLabel}
          </span>
        </span>
      </div>
      <div className="scan-portrait">
        <div className="scan-circle" />
        <div className="portrait-initials" aria-label="RM monogram">
          <span aria-hidden="true">RM</span>
          <span className="hud-logo-sweep" aria-hidden="true" />
        </div>
        <div className="face-line" />
        <div className="circuit circuit-a" />
        <div className="circuit circuit-b" />
        <span className="scan-cross cross-a" aria-hidden="true">
          +
        </span>
        <span className="scan-cross cross-b" aria-hidden="true">
          +
        </span>
        <span className="hud-shard shard-a" aria-hidden="true">
          +
        </span>
        <span className="hud-shard shard-b" aria-hidden="true">
          +
        </span>
        <span className="hud-shard shard-c" aria-hidden="true">
          +
        </span>
      </div>
      <div className="scanner-bottom mono">
        <span className="hud-coordinate" aria-label={finalCoordinates}>
          <span aria-hidden="true">
            {reduced ? finalCoordinates : coordinateText}
          </span>
        </span>
        <span
          className="hud-location"
          aria-label={`LOC / ${hud.locationLabel}`}
        >
          <span aria-hidden="true">{location}</span>
          <span
            className="hud-reserve"
            aria-hidden="true"
          >{`LOC / ${hud.locationLabel}`}</span>
        </span>
      </div>
      <div className="scanner-tick tick-1" />
      <div className="scanner-tick tick-2" />
    </div>
  );
}
