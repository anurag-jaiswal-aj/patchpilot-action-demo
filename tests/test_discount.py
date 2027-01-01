from pricing.discount import apply_bulk_discount


def test_no_discount_below_threshold() -> None:
    assert apply_bulk_discount(1000, quantity=9, threshold=10, discount_pct=15) == 9000


def test_discount_applied_above_threshold() -> None:
    assert apply_bulk_discount(1000, quantity=12, threshold=10, discount_pct=15) == 10200


def test_discount_applied_at_exact_threshold() -> None:
    assert apply_bulk_discount(1000, quantity=10, threshold=10, discount_pct=15) == 8500
