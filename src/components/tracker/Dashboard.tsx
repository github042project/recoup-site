"use client";

import { useState } from "react";
import { useSubscriptions } from "@/hooks/useSubscriptions";
import { SummaryStats } from "./SummaryStats";
import { SubscriptionForm } from "./SubscriptionForm";
import { SubscriptionRow } from "./SubscriptionRow";

export function Dashboard() {
  const {
    subscriptions,
    addSubscription,
    updateSubscription,
    cancelSubscription,
    deleteSubscription,
  } = useSubscriptions();
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const active = [...subscriptions]
    .filter((s) => s.status === "active")
    .sort((a, b) => a.nextRenewal.localeCompare(b.nextRenewal));
  const canceled = [...subscriptions].filter((s) => s.status === "canceled");
  const editingSub = editingId
    ? (subscriptions.find((s) => s.id === editingId) ?? null)
    : null;

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
  }

  function handleSubmit(values: Parameters<typeof addSubscription>[0]) {
    if (editingId) {
      updateSubscription(editingId, values);
    } else {
      addSubscription(values);
    }
    closeForm();
  }

  function openEdit(id: string) {
    setEditingId(id);
    setFormOpen(true);
  }

  return (
    <div className="space-y-6">
      <SummaryStats subscriptions={subscriptions} />

      {formOpen ? (
        <SubscriptionForm editing={editingSub} onSubmit={handleSubmit} onCancel={closeForm} />
      ) : (
        <button
          onClick={() => setFormOpen(true)}
          className="w-full rounded-xl border border-dashed border-line bg-paper-light py-4 text-sm font-medium text-slate transition hover:border-ink hover:text-ink"
        >
          + Add a subscription
        </button>
      )}

      <div className="rounded-xl border border-line bg-paper-light">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
            Active
          </p>
        </div>
        {active.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-slate sm:px-6">
            Nothing tracked yet. Add your first subscription above.
          </div>
        ) : (
          <ul className="px-5 sm:px-6">
            {active.map((sub) => (
              <SubscriptionRow
                key={sub.id}
                subscription={sub}
                onEdit={() => openEdit(sub.id)}
                onCancel={() => cancelSubscription(sub.id)}
                onRestore={() => {}}
                onDelete={() => {}}
              />
            ))}
          </ul>
        )}
      </div>

      {canceled.length > 0 && (
        <div className="rounded-xl border border-line bg-paper-dim/30">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
              Canceled
            </p>
          </div>
          <ul className="px-5 sm:px-6">
            {canceled.map((sub) => (
              <SubscriptionRow
                key={sub.id}
                subscription={sub}
                onEdit={() => {}}
                onCancel={() => {}}
                onRestore={() => updateSubscription(sub.id, { status: "active" })}
                onDelete={() => deleteSubscription(sub.id)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
