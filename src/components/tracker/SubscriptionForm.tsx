"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES, todayISO, type Subscription, type SubscriptionCategory } from "@/lib/subscriptions";

export type SubscriptionFormValues = {
  name: string;
  amount: string;
  cadence: "mo" | "yr";
  category: SubscriptionCategory;
  nextRenewal: string;
  notes: string;
};

const emptyValues: SubscriptionFormValues = {
  name: "",
  amount: "",
  cadence: "mo",
  category: "Streaming",
  nextRenewal: todayISO(),
  notes: "",
};

function fromSubscription(sub: Subscription): SubscriptionFormValues {
  return {
    name: sub.name,
    amount: String(sub.amount),
    cadence: sub.cadence,
    category: sub.category,
    nextRenewal: sub.nextRenewal,
    notes: sub.notes ?? "",
  };
}

type SubscriptionFormProps = {
  editing?: Subscription | null;
  onSubmit: (values: Omit<Subscription, "id" | "status">) => void;
  onCancel: () => void;
};

const inputClasses =
  "w-full rounded-md border border-line bg-paper-light px-3 py-2 text-sm text-ink outline-none transition focus:border-ink";

export function SubscriptionForm({ editing, onSubmit, onCancel }: SubscriptionFormProps) {
  const [values, setValues] = useState<SubscriptionFormValues>(
    editing ? fromSubscription(editing) : emptyValues,
  );
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const name = values.name.trim();
    const amount = parseFloat(values.amount);

    if (!name) {
      setError("Give it a name — even a rough one.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount needs to be a number greater than zero.");
      return;
    }
    if (!values.nextRenewal) {
      setError("Pick the next renewal date.");
      return;
    }

    onSubmit({
      name,
      amount,
      cadence: values.cadence,
      category: values.category,
      nextRenewal: values.nextRenewal,
      notes: values.notes.trim() || undefined,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-ink bg-paper-light p-5 sm:p-6"
    >
      <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
        {editing ? "Edit line item" : "New line item"}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-slate">Name</span>
          <input
            className={`mt-1 ${inputClasses}`}
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            placeholder="e.g. Netflix"
            autoFocus
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-slate">Category</span>
          <select
            className={`mt-1 ${inputClasses}`}
            value={values.category}
            onChange={(e) =>
              setValues((v) => ({ ...v, category: e.target.value as SubscriptionCategory }))
            }
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-medium text-slate">Amount</span>
          <input
            className={`mt-1 ${inputClasses} font-numeral`}
            type="number"
            step="0.01"
            min="0"
            inputMode="decimal"
            value={values.amount}
            onChange={(e) => setValues((v) => ({ ...v, amount: e.target.value }))}
            placeholder="0.00"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-slate">Billed</span>
          <select
            className={`mt-1 ${inputClasses}`}
            value={values.cadence}
            onChange={(e) =>
              setValues((v) => ({ ...v, cadence: e.target.value as "mo" | "yr" }))
            }
          >
            <option value="mo">Monthly</option>
            <option value="yr">Yearly</option>
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-medium text-slate">Next renewal</span>
          <input
            className={`mt-1 ${inputClasses} font-numeral`}
            type="date"
            value={values.nextRenewal}
            onChange={(e) => setValues((v) => ({ ...v, nextRenewal: e.target.value }))}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-xs font-medium text-slate">Notes (optional)</span>
          <input
            className={`mt-1 ${inputClasses}`}
            value={values.notes}
            onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
            placeholder="Shared with roommate, used daily, etc."
          />
        </label>
      </div>

      {error && <p className="mt-3 text-sm text-stamp">{error}</p>}

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper-light transition hover:bg-ink-soft"
        >
          {editing ? "Save changes" : "Add subscription"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm font-medium text-slate transition hover:text-ink"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
