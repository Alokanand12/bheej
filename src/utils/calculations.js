/**
 * Placeholder calculation helpers for marketplace pricing and cart totals.
 */

export function formatCurrency(amount, currency = 'INR') {
  const numericValue = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(numericValue);
}

export function calculateSubtotal(items = []) {
  return items.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return total + price * quantity;
  }, 0);
}
