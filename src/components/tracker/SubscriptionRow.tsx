"use client";

import { Money } from "@/components/ui/Money";
import { StampMark } from "@/components/ledger/StampMark";
import { daysUntil, formatDate, type Subscription } from "@/lib/subscriptions";

type SubscriptionRowProps = {
  subscription: Subscription;
  onEdit: () => void;
  onCancel: () => void;
  onRestore: () => void;
  onDelete: () => void;
};

export function SubscriptionRow({
  subscription,
  onEdit,
  onCancel,
  onRestore,
  onDelete,
}: SubscriptionRowProps) {
  const isCanceled = subscription.status === "canceled";
  const days = daysUntil(subscription.nextRenewal);
  const dueSoon = !isCanceled && days <= 7;

  return (
    <li className="flex flex-col gap-3 border-b border-line/70 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p
            className={`font-medium ${
              isCanceled ? "text-slate line-through decoration-stamp/50" : "text-ink"
            }`}
          >
            {subscription.name}
          </p>
          {dueSoon && (
            <span className="shrink-0 rounded-full bg-gold/15 px-2 py-0.5 font-numeral text-[10px] font-semibold uppercase tracking-[0.1em] text-gold">
              {days <= 0 ? "Due today" : `Due in ${days}d`}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-slate">
          {subscription.category}
          {" · "}
          {isCanceled
            ? `Canceled ${subscription.canceledAt ? formatDate(subscription.canceledAt) : ""}`
            : `Renews ${formatDate(subscription.nextRenewal)}`}
          {subscription.notes ? ` · ${subscription.notes}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        {isCanceled && <StampMark label="Canceled" active size="sm" />}
        <div className="flex items-baseline gap-1">
          <Money
            value={subscription.amount}
            className={`w-16 text-right text-sm ${isCanceled ? "text-slate line-through" : "text-ink"}`}
          />
          <span className="font-numeral text-xs text-slate">
            {subscription.cadence === "yr" ? "/yr" : "/mo"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {!isCanceled && (
            <>
              <button
                onClick={onEdit}
                className="text-xs font-medium text-slate transition hover:text-ink"
              >
                Edit
              </button>
              <button
                onClick={onCancel}
                className="text-xs font-medium text-stamp transition hover:text-stamp-dark"
              >
                Cancel
              </button>
            </>
          )}
          {isCanceled && (
            <>
              <button
                onClick={onRestore}
                className="text-xs font-medium text-slate transition hover:text-ink"
              >
                Restore
              </button>
              <button
                onClick={onDelete}
                className="text-xs font-medium text-slate transition hover:text-stamp"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}
