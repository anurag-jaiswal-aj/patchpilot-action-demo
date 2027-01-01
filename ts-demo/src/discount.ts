export interface BulkDiscountOptions {
  unitPriceCents: number;
  quantity: number;
  threshold: number;
  discountRate: number;
}

/**
 * Computes total price in cents, applying a bulk discount once quantity
 * meets or exceeds the configured threshold.
 */
export function computeBulkTotalCents(options: BulkDiscountOptions): number {
  const { unitPriceCents, quantity, threshold, discountRate } = options;
  const subtotal = unitPriceCents * quantity;
  if (quantity >= threshold) {
    return Math.round(subtotal * (1 - discountRate));
  }
  return subtotal;
}
