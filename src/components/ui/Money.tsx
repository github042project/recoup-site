type MoneyProps = {
  value: number;
  className?: string;
  signed?: boolean;
  decimals?: number;
};

export function formatMoney(value: number, decimals = 2) {
  const formatted = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `$${formatted}`;
}

export function Money({ value, className = "", signed = false, decimals = 2 }: MoneyProps) {
  const sign = signed ? (value < 0 ? "−" : "+") : value < 0 ? "−" : "";
  return (
    <span className={`font-numeral ${className}`}>
      {sign}
      {formatMoney(value, decimals)}
    </span>
  );
}
