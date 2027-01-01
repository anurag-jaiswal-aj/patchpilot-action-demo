def apply_bulk_discount(
    unit_price_cents: int,
    quantity: int,
    threshold: int = 10,
    discount_pct: int = 15,
) -> int:
    """Return total line-item price in cents, applying bulk discount at or above threshold."""
    if unit_price_cents < 0 or quantity < 0:
        raise ValueError("unit_price_cents and quantity must be non-negative")
    if threshold < 0 or not (0 <= discount_pct <= 100):
        raise ValueError("threshold must be non-negative and discount_pct in [0, 100]")

    subtotal = unit_price_cents * quantity
    # Apply discount when quantity meets or exceeds the threshold
    if quantity >= threshold:
        return subtotal - (subtotal * discount_pct) // 100
    return subtotal
