import { describe, expect, it } from "vitest";
import { formatCurrency } from "@/utils/format";

describe("formatCurrency", () => {
  it("defaults to SGD with en-SG grouping", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });

  it("respects an explicit currency code", () => {
    expect(formatCurrency(1000, { currency: "USD", locale: "en-US" })).toBe(
      "$1,000.00",
    );
  });

  it("formats zero and negative amounts", () => {
    expect(formatCurrency(0)).toBe("$0.00");
    expect(formatCurrency(-50)).toBe("-$50.00");
  });

  it("throws on non-finite amounts rather than failing silently", () => {
    expect(() => formatCurrency(Number.NaN)).toThrow(RangeError);
    expect(() => formatCurrency(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
