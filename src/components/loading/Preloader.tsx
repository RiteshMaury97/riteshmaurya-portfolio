"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { bootConfig, bootLog } from "@/lib/animation/constants";
import { useAssetProgress } from "./useAssetProgress";
import { useSceneStore } from "@/components/three/useSceneStore";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [skipVisible, setSkipVisible] = useState(false);
  const displayed = useRef(0);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const reduced = useReducedMotion();
  const { progress, reporter } = useAssetProgress();
  const finishBoot = useSceneStore((state) => state.finishBoot);
  const [logCount, setLogCount] = useState(0);

  useEffect(() => {
    let startFrame = 0;
    const query = new URLSearchParams(window.location.search);
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("rm-boot-seen") === "1";
    } catch {
      alreadySeen = true;
    }
    const shouldBoot = query.get("boot") === "1" || !alreadySeen;
    if (reduced || !shouldBoot) {
      finishBoot();
      return;
    }
    startFrame = window.requestAnimationFrame(() => {
      setStartedAt(performance.now());
      setVisible(true);
    });
    try {
      sessionStorage.setItem("rm-boot-seen", "1");
    } catch {
      /* session storage can be blocked */
    }
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const skipTimer = window.setTimeout(
      () => setSkipVisible(true),
      bootConfig.skipAfterMs,
    );
    const logTimer = window.setInterval(
      () => setLogCount((value) => Math.min(bootLog.length, value + 1)),
      bootConfig.lineIntervalMs,
    );
    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(skipTimer);
      window.clearInterval(logTimer);
      document.body.style.overflow = oldOverflow;
    };
  }, [finishBoot, reduced]);

  useEffect(() => {
    if (!visible) return;
    const smoothTimer = window.setInterval(() => {
      displayed.current = Math.max(
        displayed.current,
        Math.min(
          progress,
          displayed.current +
            Math.max(1, (progress - displayed.current) * 0.16),
        ),
      );
      setSmoothProgress(Math.round(displayed.current));
    }, 40);
    const age = performance.now() - startedAt;
    const remaining = Math.max(0, bootConfig.minimumMs - age);
    const finishTimer =
      progress >= 100
        ? window.setTimeout(() => setExiting(true), remaining)
        : undefined;
    const maxTimer = window.setTimeout(
      () => setExiting(true),
      Math.max(0, bootConfig.maximumMs - age),
    );
    return () => {
      window.clearInterval(smoothTimer);
      if (finishTimer) window.clearTimeout(finishTimer);
      window.clearTimeout(maxTimer);
    };
  }, [progress, startedAt, visible]);

  const finish = () => {
    const wait = Math.max(
      0,
      bootConfig.minimumMs - (performance.now() - startedAt),
    );
    window.setTimeout(() => setExiting(true), wait);
  };
  const completeExit = () => {
    setVisible(false);
    finishBoot();
    document.body.style.overflow = "";
  };
  return (
    <>
      {reporter}
      <AnimatePresence>
        {visible && (
          <motion.div
            className={`boot-overlay ${exiting ? "boot-exiting" : ""}`}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-label="System boot sequence"
            aria-live="polite"
          >
            <motion.div
              className="boot-panel boot-panel-top"
              animate={exiting ? { y: "-100%" } : { y: 0 }}
              transition={{
                duration: bootConfig.exitMs / 1000,
                ease: [0.76, 0, 0.24, 1],
              }}
              onAnimationComplete={() => {
                if (exiting) completeExit();
              }}
            />
            <motion.div
              className="boot-panel boot-panel-bottom"
              animate={exiting ? { y: "100%" } : { y: 0 }}
              transition={{
                duration: bootConfig.exitMs / 1000,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
            <div className="boot-content">
              <div className="boot-mark">
                <div className="boot-core" />
                <span className="boot-ring boot-ring-a" />
                <span className="boot-ring boot-ring-b" />
              </div>
              <div className="boot-title mono">R.M // SYSTEM BOOT</div>
              <ol className="boot-log mono">
                {bootLog.map((line, index) => (
                  <li
                    key={line}
                    className={index < logCount ? "log-visible" : ""}
                  >
                    {index < logCount ? line : "WAITING FOR SYSTEM"}
                  </li>
                ))}
              </ol>
              <div className="boot-progress-row mono">
                <span>INITIALIZATION</span>
                <span>{smoothProgress}%</span>
              </div>
              <div
                className="boot-track"
                aria-label={`Loading ${smoothProgress}%`}
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <i
                    key={i}
                    className={
                      i < Math.ceil((smoothProgress / 100) * 24) ? "filled" : ""
                    }
                  />
                ))}
              </div>
              {skipVisible && (
                <button
                  className="boot-skip mono"
                  onClick={finish}
                  aria-label="Skip boot sequence"
                >
                  [→] SKIP INTRO
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
