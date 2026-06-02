/**
 * Currency formatting helpers. Defaults to SGD per Singapore-first positioning.
 * Financial formatting is business logic and is covered by tests.
 */

export interface FormatCurrencyOptions {
  /** ISO 4217 currency code. Defaults to SGD. */
  readonly currency?: string;
  /** BCP 47 locale tag controlling grouping and symbol placement. Defaults to en-SG. */
  readonly locale?: string;
}

/**
 * Format a numeric amount as a localized currency string.
 *
 * @throws {RangeError} if `amount` is not a finite number.
 */
export function formatCurrency(
  amount: number,
  options: FormatCurrencyOptions = {},
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError(`formatCurrency: amount must be finite, received ${amount}`);
  }

  const { currency = "SGD", locale = "en-SG" } = options;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}
