/**
 * FreightForwarder domain types.
 *
 * A FreightForwarder is an intermediary company that arranges cargo shipping
 * on behalf of shippers. In Singapore, onboarding a forwarder as a
 * counterparty requires KYC (Know Your Customer) and AML
 * (Anti-Money Laundering) checks per MAS guidelines.
 */

/**
 * KYC (Know Your Customer) verification status for a freight forwarder.
 *
 * - pending:  KYC documents requested but not yet submitted.
 * - in-review: Documents received; compliance team reviewing against MAS/ACRA records.
 * - approved:  Counterparty cleared — safe to transact.
 * - rejected:  Failed KYC or AML checks; do not transact.
 * - expired:   Previous approval lapsed; re-verification required before new deals.
 */
export type KycStatus =
  | "pending"
  | "in-review"
  | "approved"
  | "rejected"
  | "expired";

/**
 * A freight forwarder counterparty record.
 *
 * Never enter a deal with a forwarder whose `kycStatus` is not "approved".
 * Flag any status change to "rejected" or "expired" immediately — it
 * invalidates pending transactions with that counterparty.
 */
export interface FreightForwarder {
  /** UUID — stable identifier for this forwarder record. */
  readonly id: string;

  /**
   * Registered company name.
   * Cross-check against ACRA (Accounting and Corporate Regulatory Authority)
   * records for Singapore entities before approving.
   */
  readonly companyName: string;

  /**
   * Country of registration.
   * ISO 3166-1 alpha-2 country code, e.g. "SG", "CN", "MY".
   * Determines which regulatory framework applies for compliance checks.
   */
  readonly country: string;

  /** Full name of the primary contact person at the forwarder. */
  readonly contactName: string;

  /**
   * Business email address of the primary contact.
   * Used for document exchange, quote requests, and compliance correspondence.
   */
  readonly email: string;

  /**
   * Current KYC/AML verification status.
   * Only "approved" forwarders may be used in active shipments.
   */
  kycStatus: KycStatus;
}
