"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { StampMark } from "./StampMark";

type Line = { from: "recoup" | "merchant"; text: string };

const script: Line[] = [
  {
    from: "recoup",
    text: "Hi — requesting cancellation of membership #88213 on behalf of the account holder, effective today.",
  },
  {
    from: "merchant",
    text: "We'd hate to see you go! We can offer 3 months at 50% off if you stay with us today.",
  },
  {
    from: "recoup",
    text: "The member has declined all retention offers. Please proceed with the cancellation.",
  },
  {
    from: "merchant",
    text: "Cancellations must be completed in person at your home branch during staffed hours.",
  },
  {
    from: "recoup",
    text: "This membership was sold online, and state law requires online cancellations to be honored the same way. Please confirm in writing.",
  },
  {
    from: "merchant",
    text: "Cancellation processed. Confirmation #C-58291. We're sorry to see you go.",
  },
];

const STEP_MS = 1700;
const HOLD_STEPS = 2; // extra ticks to hold on the stamp before looping
const TOTAL_STEPS = script.length + 1; // messages + stamp

export function CancellationReplay() {
  const frameRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.35, once: true });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  // null = follow auto-play (starts when scrolled into view);
  // true/false = the user pressed play/pause and their choice wins
  const [userWantsPlay, setUserWantsPlay] = useState<boolean | null>(null);

  const playing =
    !reduce && (userWantsPlay === null ? inView : userWantsPlay);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStep((s) => (s >= TOTAL_STEPS + HOLD_STEPS ? 0 : s + 1));
    }, STEP_MS);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTo({ top: log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [step, reduce]);

  // reduced motion: show the whole transcript statically
  const effectiveStep = reduce ? TOTAL_STEPS : step;
  const visibleLines = script.slice(0, Math.min(effectiveStep, script.length));
  const stampVisible = effectiveStep > script.length;
  const progress = (Math.min(effectiveStep, TOTAL_STEPS) / TOTAL_STEPS) * 100;

  return (
    <div
      ref={frameRef}
      className="overflow-hidden rounded-xl border border-line bg-paper-light shadow-[0_1px_0_0_rgba(22,35,61,0.05),0_24px_60px_-32px_rgba(22,35,61,0.4)]"
    >
      {/* player chrome: header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className={`h-2.5 w-2.5 shrink-0 rounded-full bg-stamp ${
              playing && !reduce ? "animate-pulse" : ""
            }`}
          />
          <p className="truncate font-numeral text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
            Replay · Iron Gate Fitness
          </p>
        </div>
        <p className="shrink-0 font-numeral text-xs text-slate">0:43</p>
      </div>

      {/* transcript */}
      <div ref={logRef} className="h-[340px] space-y-3 overflow-hidden px-5 py-5 sm:px-6">
        {visibleLines.map((line, i) => {
          const isRecoup = line.from === "recoup";
          return (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                isRecoup
                  ? "ml-auto rounded-br-sm bg-ink text-paper-light"
                  : "rounded-bl-sm border border-line bg-paper-dim/60 text-ink"
              }`}
            >
              <p
                className={`font-numeral text-[9px] font-semibold uppercase tracking-[0.14em] ${
                  isRecoup ? "text-paper-light/50" : "text-slate"
                }`}
              >
                {isRecoup ? "Recoup agent" : "Iron Gate Fitness"}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed">{line.text}</p>
            </motion.div>
          );
        })}
        {stampVisible && (
          <div className="flex flex-col items-center gap-3 pt-4 text-center">
            <StampMark label="Canceled" active={stampVisible} />
            <p className="font-numeral text-sm font-semibold text-ledger">
              $54.00/mo back where it belongs
            </p>
          </div>
        )}
      </div>

      {/* player chrome: footer */}
      <div className="flex items-center gap-4 border-t border-line px-5 py-3 sm:px-6">
        {!reduce && (
          <button
            onClick={() => setUserWantsPlay(!playing)}
            className="shrink-0 rounded-full border border-ink px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-ink hover:text-paper-light"
          >
            {playing ? "Pause" : "Play"}
          </button>
        )}
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
          <div
            className="h-full rounded-full bg-stamp transition-[width] duration-500 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="shrink-0 font-numeral text-[10px] uppercase tracking-[0.14em] text-slate">
          Condensed transcript
        </p>
      </div>
    </div>
  );
}
