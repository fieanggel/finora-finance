/** Format numbers as USD for dashboard and tables. */

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Prefix + for income rows and - for expense in lists. */
export function formatSignedUsd(amount: number, type: "income" | "expense") {
  const abs = formatUsd(Math.abs(amount));
  return type === "income" ? `+${abs}` : `-${abs}`;
}
