import { Money } from "@/components/ui/Money";
import { daysUntil, monthlyAmount, type Subscription } from "@/lib/subscriptions";

type SummaryStatsProps = {
  subscriptions: Subscription[];
};

export function SummaryStats({ subscriptions }: SummaryStatsProps) {
  const active = subscriptions.filter((s) => s.status === "active");
  const canceled = subscriptions.filter((s) => s.status === "canceled");

  const monthlyTotal = active.reduce((sum, s) => sum + monthlyAmount(s), 0);
  const yearlyTotal = monthlyTotal * 12;
  const reclaimedMonthly = canceled.reduce((sum, s) => sum + monthlyAmount(s), 0);
  const dueSoonCount = active.filter((s) => daysUntil(s.nextRenewal) <= 7).length;

  const tiles = [
    { label: "Active subscriptions", value: <span className="font-numeral">{active.length}</span> },
    { label: "Spending / month", value: <Money value={monthlyTotal} />, tone: "text-ink" },
    { label: "Spending / year", value: <Money value={yearlyTotal} />, tone: "text-ink" },
    {
      label: "Reclaimed / month",
      value: <Money value={reclaimedMonthly} />,
      tone: "text-ledger",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
      {tiles.map((tile) => (
        <div key={tile.label} className="bg-paper-light p-4 sm:p-5">
          <p className="font-numeral text-[10px] uppercase tracking-[0.14em] text-slate">
            {tile.label}
          </p>
          <p className={`mt-1.5 text-xl font-semibold sm:text-2xl ${tile.tone ?? "text-ink"}`}>
            {tile.value}
          </p>
        </div>
      ))}
      {dueSoonCount > 0 && (
        <div className="col-span-2 bg-gold/10 p-4 sm:col-span-4 sm:p-5">
          <p className="font-numeral text-xs text-gold">
            {dueSoonCount} subscription{dueSoonCount === 1 ? "" : "s"} renewing in the next 7
            days.
          </p>
        </div>
      )}
    </div>
  );
}
