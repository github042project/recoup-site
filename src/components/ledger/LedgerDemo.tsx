"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroLedger, type LedgerItem } from "@/lib/data";
import { Money } from "@/components/ui/Money";
import { StampMark } from "./StampMark";

function monthlyValue(item: LedgerItem) {
  const base =
    item.verdict === "downgrade" ? item.estimatedSavings ?? 0 : item.amount;
  return item.cadence === "yr" ? base / 12 : base;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function tweenTo(
  from: number,
  to: number,
  durationMs: number,
  onUpdate: (value: number) => void,
) {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onUpdate(to);
    return;
  }
  const start = performance.now();
  function frame(now: number) {
    const t = Math.min((now - start) / durationMs, 1);
    onUpdate(from + (to - from) * easeOutCubic(t));
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const actionable = heroLedger.filter((i) => i.verdict !== "keep");

export function LedgerDemo() {
  const [status, setStatus] = useState<"idle" | "running" | "done">("idle");
  const [processed, setProcessed] = useState<Set<string>>(new Set());
  const [displayTotal, setDisplayTotal] = useState(0);
  const totalRef = useRef(0);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  const runAudit = useCallback(() => {
    if (status === "running") return;
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    setProcessed(new Set());
    setDisplayTotal(0);
    totalRef.current = 0;
    setStatus("running");

    actionable.forEach((item, i) => {
      const t = setTimeout(() => {
        setProcessed((prev) => new Set(prev).add(item.id));
        const from = totalRef.current;
        const to = from + monthlyValue(item);
        totalRef.current = to;
        tweenTo(from, to, 600, setDisplayTotal);
        if (i === actionable.length - 1) {
          timeouts.current.push(setTimeout(() => setStatus("done"), 700));
        }
      }, 500 + i * 650);
      timeouts.current.push(t);
    });
  }, [status]);

  // auto-run when a link elsewhere on the page sends the visitor here
  // specifically to see the audit happen (e.g. the final CTA). Anchor
  // clicks on the same page don't remount this component, only change
  // the hash, so a plain mount check isn't enough — listen for it too.
  // A ref keeps this wired up once on mount (not on every status change,
  // which would otherwise re-fire the check and restart a finished audit).
  const runAuditRef = useRef(runAudit);
  useEffect(() => {
    runAuditRef.current = runAudit;
  }, [runAudit]);

  useEffect(() => {
    function trigger() {
      if (window.location.hash === "#run-audit") runAuditRef.current();
    }
    const initial = setTimeout(trigger, 500);
    window.addEventListener("hashchange", trigger);
    return () => {
      clearTimeout(initial);
      window.removeEventListener("hashchange", trigger);
    };
  }, []);

  return (
    <div
      id="run-audit"
      className="rounded-xl border border-line bg-paper-light shadow-[0_1px_0_0_rgba(22,35,61,0.05),0_24px_60px_-32px_rgba(22,35,61,0.4)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
            Live audit
          </p>
          <p className="truncate font-display text-lg text-ink">
            Checking Account &middot;&middot;&middot;&middot;4471
          </p>
        </div>
        <button
          onClick={runAudit}
          disabled={status === "running"}
          className="shrink-0 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper-light transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "idle" && "Run the audit"}
          {status === "running" && "Auditing…"}
          {status === "done" && "Run it again"}
        </button>
      </div>

      <ul>
        {heroLedger.map((item) => {
          const isProcessed = processed.has(item.id);
          const isKeep = item.verdict === "keep";
          return (
            <li
              key={item.id}
              className="flex items-center gap-3 border-b border-line/70 px-5 py-3.5 last:border-b-0 sm:px-6"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{item.merchant}</p>
                <p className="truncate text-xs text-slate">
                  {item.category}
                  {item.note ? ` · ${item.note}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {!isKeep && (
                  <StampMark
                    label={item.verdict === "cancel" ? "Canceled" : "Downgraded"}
                    tone={item.verdict === "cancel" ? "stamp" : "ledger"}
                    active={isProcessed}
                    size="sm"
                  />
                )}
                {isKeep && status === "done" && (
                  <span className="font-numeral text-[11px] uppercase tracking-[0.14em] text-slate">
                    Kept
                  </span>
                )}
                <Money
                  value={item.amount}
                  className={`w-[4.5rem] text-right text-sm ${
                    isProcessed && item.verdict === "cancel"
                      ? "text-slate line-through decoration-stamp/60"
                      : "text-ink"
                  }`}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between border-t border-line px-5 py-4 sm:px-6">
        <div>
          <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
            Reclaimed / month
          </p>
          {status === "done" && (
            <p className="font-numeral text-[11px] text-slate">
              <Money value={displayTotal * 12} decimals={0} /> per year
            </p>
          )}
        </div>
        <Money value={displayTotal} className="text-2xl font-semibold text-ledger" />
      </div>
    </div>
  );
}
