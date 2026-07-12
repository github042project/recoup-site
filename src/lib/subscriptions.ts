export type SubscriptionCategory =
  | "Streaming"
  | "Software"
  | "Fitness"
  | "Music"
  | "Storage"
  | "Food"
  | "News"
  | "Gaming"
  | "Other";

export const CATEGORIES: SubscriptionCategory[] = [
  "Streaming",
  "Software",
  "Fitness",
  "Music",
  "Storage",
  "Food",
  "News",
  "Gaming",
  "Other",
];

export type Subscription = {
  id: string;
  name: string;
  amount: number;
  cadence: "mo" | "yr";
  category: SubscriptionCategory;
  /** ISO date (YYYY-MM-DD) of the next renewal. */
  nextRenewal: string;
  notes?: string;
  status: "active" | "canceled";
  canceledAt?: string;
};

export function monthlyAmount(sub: Pick<Subscription, "amount" | "cadence">) {
  return sub.cadence === "yr" ? sub.amount / 12 : sub.amount;
}

/**
 * Formats a Date as a local-timezone YYYY-MM-DD string. Deliberately not
 * `toISOString().slice(0, 10)` — that converts to UTC first, which rolls
 * the date back a day for any timezone ahead of UTC (e.g. IST) depending
 * on the time of day.
 */
function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Rolls a past-due renewal date forward to the next occurrence, cadence at a time. */
export function nextOccurrence(dateStr: string, cadence: "mo" | "yr"): string {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  while (date < today) {
    if (cadence === "mo") {
      date.setMonth(date.getMonth() + 1);
    } else {
      date.setFullYear(date.getFullYear() + 1);
    }
  }
  return toLocalISODate(date);
}

export function daysUntil(dateStr: string): number {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = date.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function todayISO(): string {
  return toLocalISODate(new Date());
}

export function makeId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `sub_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
