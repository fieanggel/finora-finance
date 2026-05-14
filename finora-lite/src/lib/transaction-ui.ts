/** Pick a Material Symbol for a category label (simple keyword rules). */

export function iconForCategory(category: string): string {
  const c = category.toLowerCase();
  if (c.includes("food") || c.includes("dining") || c.includes("grocery")) return "restaurant";
  if (c.includes("transport") || c.includes("car") || c.includes("fuel")) return "directions_car";
  if (c.includes("subscription") || c.includes("entertain") || c.includes("stream")) return "subscriptions";
  if (c.includes("salary") || c.includes("income") || c.includes("payroll")) return "payments";
  if (c.includes("shop")) return "shopping_bag";
  return "receipt_long";
}

export function badgeClassForType(type: string) {
  return type === "income"
    ? "bg-primary-container/20 text-primary"
    : "bg-secondary-container/20 text-on-secondary-container";
}
