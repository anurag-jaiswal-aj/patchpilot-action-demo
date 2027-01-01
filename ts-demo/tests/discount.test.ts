import { describe, expect, it } from "vitest";
import { computeBulkTotalCents } from "../src/discount.ts";

describe("computeBulkTotalCents", () => {
  it("charges full price below threshold", () => {
    expect(
      computeBulkTotalCents({
        unitPriceCents: 1000,
        quantity: 9,
        threshold: 10,
        discountRate: 0.1,
      }),
    ).toBe(9000);
  });

  it("applies bulk discount above threshold", () => {
    expect(
      computeBulkTotalCents({
        unitPriceCents: 1000,
        quantity: 12,
        threshold: 10,
        discountRate: 0.1,
      }),
    ).toBe(10800);
  });

  it("applies bulk discount at exact threshold", () => {
    expect(
      computeBulkTotalCents({
        unitPriceCents: 1000,
        quantity: 10,
        threshold: 10,
        discountRate: 0.1,
      }),
    ).toBe(9000);
  });
});
