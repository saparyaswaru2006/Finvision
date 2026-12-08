export function formatINR(value) {
  const n = Number(value ?? 0);
  if (Number.isNaN(n)) return "₹0.00";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);
}

// ✅ So even default imports work
export default formatINR;