"use client";

import { motion, useReducedMotion } from "framer-motion";
import { formatMoney } from "@/components/ui/Money";

const MONTHLY_WASTE = 179.42;
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

/**
 * Cumulative "money quietly gone" bar chart for the Problem section.
 * Renders on the dark navy background.
 */
export function LeakChart({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const yearTotal = MONTHLY_WASTE * 12;

  return (
    <div className={`rounded-lg border border-paper-light/15 bg-paper-light/[0.04] p-5 ${className}`}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-paper-light/50">
          The same charges, left alone for a year
        </p>
        <p className="shrink-0 font-numeral text-sm font-semibold text-gold">
          {formatMoney(yearTotal, 0)}
        </p>
      </div>
      <div className="mt-4 flex h-28 items-end gap-1.5" aria-hidden>
        {MONTHS.map((m, i) => {
          const height = ((i + 1) / 12) * 100;
          const isLast = i === 11;
          return (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <motion.div
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.06, ease: "easeOut" }}
                style={{ height: `${height}%`, transformOrigin: "bottom" }}
                className={`w-full rounded-t-[3px] ${isLast ? "bg-stamp" : "bg-gold/75"}`}
              />
              <span className="font-numeral text-[9px] leading-none text-paper-light/40">{m}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-paper-light/50">
        {formatMoney(MONTHLY_WASTE)} a month in forgotten charges compounds
        into <span className="font-numeral text-gold">{formatMoney(yearTotal, 0)}</span> by
        December — quietly, twelve times.
      </p>
    </div>
  );
}
