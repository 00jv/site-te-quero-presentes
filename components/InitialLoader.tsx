"use client";

import { useEffect, useState } from "react";
import { Gift, Sparkles } from "lucide-react";

const EXIT_DURATION = 500;

export default function InitialLoader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();
    const previousOverflow = document.body.style.overflow;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumDisplayTime = prefersReducedMotion ? 350 : 1250;
    let finishTimer = 0;
    let removeTimer = 0;
    let fallbackTimer = 0;
    let finishScheduled = false;

    document.body.style.overflow = "hidden";

    const finishLoading = () => {
      if (finishScheduled) return;
      finishScheduled = true;

      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minimumDisplayTime - elapsed);

      finishTimer = window.setTimeout(() => {
        setIsLeaving(true);
        document.body.style.overflow = previousOverflow;
        removeTimer = window.setTimeout(() => setIsVisible(false), EXIT_DURATION);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
      fallbackTimer = window.setTimeout(finishLoading, 3500);
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`initial-loader ${isLeaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Carregando Te Quero Presentes"
    >
      <div className="initial-loader-content">
        <div className="initial-loader-mark" aria-hidden="true">
          <span className="initial-loader-ring" />
          <span className="initial-loader-ring ring-secondary" />
          <span className="initial-loader-sparkle sparkle-left">
            <Sparkles size={22} strokeWidth={1.8} />
          </span>
          <span className="initial-loader-sparkle sparkle-right">
            <Sparkles size={18} strokeWidth={1.8} />
          </span>
          <span className="initial-loader-gift">
            <Gift size={45} strokeWidth={1.7} />
          </span>
        </div>

        <div className="initial-loader-brand">
          <span>Te Quero</span>
          <strong>Presentes</strong>
        </div>
        <p>Preparando uma surpresa para você…</p>

        <div className="initial-loader-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
