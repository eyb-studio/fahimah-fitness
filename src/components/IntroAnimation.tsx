"use client";

import { useEffect, useState } from "react";

const STAGE_DRAW = 1500; // ms — outline stroke draws in
const STAGE_FILL = 900; // ms — outline → filled mark, wordmark fades in
const STAGE_HOLD = 600; // ms — let the logo breathe
const STAGE_EXIT = 700; // ms — overlay fades out
const TOTAL = STAGE_DRAW + STAGE_FILL + STAGE_HOLD + STAGE_EXIT;

export function IntroAnimation() {
  // SSR renders the overlay opaque from the very first paint, so the user
  // never sees Hero/Nav flash. Once playback completes we unmount it.
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("intro-playing");

    const finish = () => {
      setShow(false);
      document.body.style.overflow = "";
      document.documentElement.classList.remove("intro-playing");
      document.documentElement.classList.add("intro-done");
      window.dispatchEvent(new Event("alpha-intro-done"));
    };

    // Auto-finish after CSS animation completes
    const timer = setTimeout(finish, TOTAL);

    // Skip on click/tap (anywhere)
    const skip = () => {
      clearTimeout(timer);
      finish();
    };
    const overlay = document.getElementById("alpha-intro-overlay");
    overlay?.addEventListener("click", skip, { once: true });

    return () => {
      clearTimeout(timer);
      overlay?.removeEventListener("click", skip);
      document.body.style.overflow = "";
      document.documentElement.classList.remove("intro-playing");
    };
  }, []);

  if (!show) return null;

  return (
    <div
      id="alpha-intro-overlay"
      role="presentation"
      className="alpha-intro fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-ink"
    >
      {/* Vignette glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,242,236,0.06) 0%, transparent 55%)",
        }}
      />

      <div className="alpha-intro-stage relative w-[min(70vw,460px)] text-bone">
        <svg viewBox="0 0 240 280" className="h-auto w-full" aria-hidden>
          {/* Outline frame that draws via CSS — in brand rose */}
          <g
            className="alpha-intro-outline"
            fill="none"
            stroke="var(--color-rose)"
            strokeWidth={2.2}
            strokeLinejoin="miter"
            strokeLinecap="square"
          >
            <path
              className="alpha-intro-stroke alpha-intro-stroke-1"
              d="M40 30 L200 30 L200 190 L40 190 Z"
            />
          </g>

          {/* "F" — fades in after outline draws, in rose */}
          <g className="alpha-intro-fill">
            <text
              x="120"
              y="160"
              textAnchor="middle"
              fontFamily="var(--font-anton), 'Anton', sans-serif"
              fontSize="140"
              letterSpacing="-4"
              fill="var(--color-rose)"
            >
              F
            </text>
          </g>

          {/* FAHIMA FITNESS wordmark */}
          <text
            className="alpha-intro-wordmark"
            x="120"
            y="225"
            textAnchor="middle"
            fontFamily="var(--font-anton), 'Anton', sans-serif"
            fontSize="28"
            letterSpacing="6"
            fill="currentColor"
          >
            FAHIMA FITNESS
          </text>

          {/* Underline — rose */}
          <line
            className="alpha-intro-underline"
            x1="80"
            y1="240"
            x2="160"
            y2="240"
            stroke="var(--color-rose)"
            strokeWidth="1.2"
          />

          {/* Subline */}
          <text
            className="alpha-intro-subline"
            x="120"
            y="260"
            textAnchor="middle"
            fontFamily="var(--font-jetbrains), monospace"
            fontSize="9"
            letterSpacing="4"
            fill="currentColor"
            opacity="0.5"
          >
            AJMAN · LADIES ONLY
          </text>
        </svg>
      </div>

      <span className="alpha-intro-skip absolute bottom-10 left-1/2 -translate-x-1/2 text-mono text-bone/40">
        Tap to skip
      </span>
    </div>
  );
}
