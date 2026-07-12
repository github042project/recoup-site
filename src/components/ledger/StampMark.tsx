"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

type StampTone = "stamp" | "ledger";

type StampMarkProps = {
  label: string;
  tone?: StampTone;
  /** Controlled trigger. If omitted, the stamp fires once when scrolled into view. */
  active?: boolean;
  size?: "sm" | "md";
  rotation?: number;
  className?: string;
};

const toneClasses: Record<StampTone, string> = {
  stamp: "border-stamp text-stamp",
  ledger: "border-ledger text-ledger",
};

const toneRing: Record<StampTone, string> = {
  stamp: "border-stamp",
  ledger: "border-ledger",
};

export function StampMark({
  label,
  tone = "stamp",
  active,
  size = "md",
  rotation = -5,
  className = "",
}: StampMarkProps) {
  const reduce = useReducedMotion();
  const sizeClasses =
    size === "sm"
      ? "text-[11px] px-2 py-[3px] border-2 rounded-[3px_5px_4px_6px]"
      : "text-base sm:text-lg px-3.5 py-1 border-[3px] rounded-[4px_7px_5px_8px]";

  const slamVariants: Variants = {
    hidden: { opacity: 0, scale: 2.4, rotate: rotation - 20, y: -46 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: rotation,
      y: 0,
      transition: reduce
        ? { duration: 0.15 }
        : { type: "spring", stiffness: 620, damping: 16, mass: 0.85 },
    },
  };

  const ghostVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 0.28,
      transition: { delay: reduce ? 0 : 0.04, duration: 0.2 },
    },
  };

  const ringVariants: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
      opacity: [0, 0.35, 0],
      scale: [0.6, 1.5, 1.9],
      transition: { duration: reduce ? 0 : 0.5, ease: "easeOut" },
    },
  };

  const shared =
    active === undefined
      ? {
          initial: "hidden",
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-80px" },
        }
      : { initial: "hidden", animate: active ? "visible" : "hidden" };

  return (
    <span className={`relative inline-block select-none leading-none ${className}`}>
      <motion.span
        aria-hidden
        variants={ringVariants}
        {...shared}
        className={`absolute -inset-2 rounded-full border-2 ${toneRing[tone]}`}
      />
      <motion.span
        aria-hidden
        variants={ghostVariants}
        {...shared}
        style={{ rotate: rotation - 3 }}
        className={`absolute inset-0 translate-x-[3px] translate-y-[2px] border-dashed font-display font-semibold uppercase tracking-[0.14em] ${toneClasses[tone]} ${sizeClasses}`}
      >
        {label}
      </motion.span>
      <motion.span
        variants={slamVariants}
        {...shared}
        className={`relative block bg-paper-light/60 font-display font-semibold uppercase tracking-[0.14em] ${toneClasses[tone]} ${sizeClasses}`}
      >
        {label}
      </motion.span>
    </span>
  );
}
