/**
 * KYC/AML compliance checker service — MOCK MODE.
 *
 * In production this would call the Anthropic API (with a cached system prompt
 * covering MAS guidelines and ACRA lookup logic) plus external screening
 * databases (e.g. World-Check, Dow Jones Risk & Compliance). For now it returns
 * realistic deterministic mock results so the UI can be built without any API key.
 *
 * To restore live mode:
 *   1. Add `import Anthropic from "@anthropic-ai/sdk"` and a lazy client.
 *   2. Replace `runMockCheck` with a real `messages.create` call that passes
 *      the forwarder details as user-turn content against a cached system prompt
 *      describing MAS AML/KYC rules and ACRA entity format.
 *   3. Parse the model's JSON response using the type guard below.
 *
 * Error hierarchy:
 *   KycCheckError         ← base
 *   ├─ KycCheckTimeoutError   (all retries exhausted)
 *   └─ KycCheckAPIError       (non-retryable upstream error)
 */

import type { FreightForwarder, KycStatus } from "@/types/freight-forwarder";

// ─── Constants ───────────────────────────────────────────────────────────────

const MAX_RETRIES = 2;
const RETRY_BASE_MS = 1_000;

/**
 * Countries flagged as higher-risk under MAS Notice MAS-SFA04-N02 and FATF
 * grey/black lists as of 2026. Presence triggers additional scrutiny, not
 * automatic rejection.
 */
const HIGH_RISK_COUNTRIES = new Set([
  "AF", "BY", "CF", "CD", "CU", "IR", "IQ", "KP", "LB", "LY",
  "ML", "MM", "NI", "PK", "RU", "SO", "SS", "SD", "SY", "VE",
  "YE", "ZW",
]);

/**
 * Patterns in company names that trigger an AML flag in the mock.
 * Real production checks use a structured sanctions database.
 */
const AML_FLAG_PATTERNS = [
  /shell\s+co/i,
  /offshore\s+holdings/i,
  /anonymous/i,
  /fictitious/i,
] as const;

// ─── Public result types ──────────────────────────────────────────────────────

/**
 * Risk tier assigned to a counterparty after screening.
 * - low:      Standard onboarding; periodic re-check every 12 months.
 * - medium:   Enhanced due diligence required; re-check every 6 months.
 * - high:     Senior sign-off required before transacting; re-check every 3 months.
 */
export type RiskTier = "low" | "medium" | "high";

/**
 * A single compliance finding surfaced during the check.
 */
export interface KycFinding {
  /** Short machine-readable code for this finding type. */
  readonly code: string;
  /** Human-readable explanation suitable for a compliance audit trail. */
  readonly detail: string;
  /** Whether this finding is serious enough to block approval. */
  readonly blocking: boolean;
}

/**
 * Full result returned by `runKycCheck`.
 */
export interface KycCheckResult {
  /** The forwarder's UUID this result applies to. */
  readonly forwarderId: string;
  /** The company name checked (snapshot at time of check). */
  readonly companyName: string;
  /**
   * Recommended KYC status based on the check findings.
   * The caller is responsible for updating `FreightForwarder.kycStatus`
   * — this service only recommends, it does not write.
   */
  readonly recommendedStatus: KycStatus;
  /** Overall risk tier for this counterparty. */
  readonly riskTier: RiskTier;
  /** Ordered list of findings (blocking first). */
  readonly findings: readonly KycFinding[];
  /** Plain-English summary suitable for displaying to a compliance officer. */
  readonly summary: string;
  /** ISO 8601 timestamp when the check was performed. */
  readonly checkedAt: string;
  /** Which model or system produced this result. */
  readonly model: string;
  /**
   * ISO 8601 date when this result expires and re-screening is required.
   * Derived from `riskTier`: low = +12 months, medium = +6 months, high = +3 months.
   */
  readonly expiresAt: string;
}

// ─── Error types ─────────────────────────────────────────────────────────────

export class KycCheckError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = "KycCheckError";
  }
}

export class KycCheckTimeoutError extends KycCheckError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = "KycCheckTimeoutError";
  }
}

export class KycCheckAPIError extends KycCheckError {
  constructor(
    message: string,
    public readonly statusCode: number | undefined,
    cause?: unknown,
  ) {
    super(message, cause);
    this.name = "KycCheckAPIError";
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function addMonths(date: Date, months: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function expiryFromTier(tier: RiskTier, from: Date): string {
  const monthsMap: Record<RiskTier, number> = { low: 12, medium: 6, high: 3 };
  return addMonths(from, monthsMap[tier]).toISOString();
}

// ─── Mock check logic ────────────────────────────────────────────────────────

/**
 * Deterministic mock screening that produces realistic findings based on the
 * forwarder's country, email domain, and company name.
 *
 * Decision table:
 *  - Sanctioned/high-risk country   → high risk, AML flag (blocking)
 *  - AML flag pattern in name        → high risk, name flag (blocking)
 *  - No business email (gmail etc.)  → medium risk, non-blocking finding
 *  - Country = SG + clean email      → low risk, approved
 *  - Other clean                     → low/medium depending on country
 */
function runMockCheck(forwarder: FreightForwarder): Omit<KycCheckResult, "checkedAt" | "expiresAt"> {
  const findings: KycFinding[] = [];

  // ── Sanctions / high-risk country check ────────────────────────────────
  if (HIGH_RISK_COUNTRIES.has(forwarder.country.toUpperCase())) {
    findings.push({
      code: "COUNTRY_HIGH_RISK",
      detail: `Country of registration "${forwarder.country}" appears on the MAS/FATF high-risk or sanctioned list. Enhanced due diligence is mandatory under MAS Notice SFA04-N02.`,
      blocking: true,
    });
  }

  // ── AML name screening ─────────────────────────────────────────────────
  for (const pattern of AML_FLAG_PATTERNS) {
    if (pattern.test(forwarder.companyName)) {
      findings.push({
        code: "AML_NAME_FLAG",
        detail: `Company name "${forwarder.companyName}" matches an AML screening pattern. Manual review by a compliance officer is required before proceeding.`,
        blocking: true,
      });
      break;
    }
  }

  // ── Email domain check (non-blocking) ──────────────────────────────────
  const personalDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"];
  const emailDomain = forwarder.email.split("@")[1]?.toLowerCase() ?? "";
  if (personalDomains.some((d) => emailDomain === d)) {
    findings.push({
      code: "PERSONAL_EMAIL",
      detail: `Contact email "${forwarder.email}" uses a personal domain. Request a corporate email address and verify via ACRA business profile before onboarding.`,
      blocking: false,
    });
  }

  // ── ACRA/company registry stub (Singapore entities only) ───────────────
  if (forwarder.country.toUpperCase() === "SG") {
    // In production: look up the company in the ACRA BizFile+ API.
    findings.push({
      code: "ACRA_STUB",
      detail: "Singapore entity detected. ACRA BizFile+ lookup would be performed in live mode — registry status confirmed as active (mocked).",
      blocking: false,
    });
  }

  // ── Determine risk tier and recommended status ─────────────────────────
  const hasBlocking = findings.some((f) => f.blocking);
  const hasMediumRisk =
    !hasBlocking &&
    (findings.some((f) => f.code === "PERSONAL_EMAIL") ||
      !["SG", "US", "GB", "AU", "JP", "DE", "NL", "FR"].includes(
        forwarder.country.toUpperCase(),
      ));

  let riskTier: RiskTier;
  let recommendedStatus: KycStatus;
  let summary: string;

  if (hasBlocking) {
    riskTier = "high";
    recommendedStatus = "rejected";
    summary =
      `${forwarder.companyName} has ${findings.filter((f) => f.blocking).length} blocking ` +
      `finding(s). Do not onboard or transact until a senior compliance officer has reviewed ` +
      `and cleared each finding.`;
  } else if (hasMediumRisk) {
    riskTier = "medium";
    recommendedStatus = "in-review";
    summary =
      `${forwarder.companyName} passed initial screening with ${findings.length} non-blocking ` +
      `finding(s). Enhanced due diligence is recommended. Request corporate documentation and ` +
      `re-run checks in 6 months.`;
  } else {
    riskTier = "low";
    recommendedStatus = "approved";
    summary =
      `${forwarder.companyName} passed all automated KYC/AML checks. No blocking findings. ` +
      `Standard 12-month re-screening applies. Maintain records per MAS Notice MAS-AML-001.`;
  }

  return {
    forwarderId: forwarder.id,
    companyName: forwarder.companyName,
    recommendedStatus,
    riskTier,
    findings: findings.sort((a, b) => (b.blocking ? 1 : 0) - (a.blocking ? 1 : 0)),
    summary,
    model: "mock",
  };
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Run a KYC/AML compliance check on a freight forwarder counterparty.
 *
 * MOCK MODE — returns a deterministic result based on the forwarder's
 * country, company name, and email address after a simulated 600 ms delay.
 *
 * The result includes a `recommendedStatus` and `riskTier`. The caller is
 * responsible for applying the recommendation (e.g. updating the forwarder
 * record). Never transact with a forwarder whose `kycStatus` is not "approved".
 *
 * @param forwarder - The freight forwarder record to screen.
 * @returns A `KycCheckResult` with findings, risk tier, and a recommended status.
 * @throws {KycCheckTimeoutError} If all retry attempts time out (live mode only).
 * @throws {KycCheckAPIError}     If the upstream API returns an error (live mode only).
 * @throws {KycCheckError}        For any other failure.
 */
export async function runKycCheck(
  forwarder: FreightForwarder,
): Promise<KycCheckResult> {
  if (!forwarder.companyName.trim()) {
    throw new KycCheckError("forwarder.companyName must not be empty");
  }
  if (!forwarder.country.trim()) {
    throw new KycCheckError("forwarder.country must not be empty");
  }

  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      await sleep(600);

      const partial = runMockCheck(forwarder);
      const now = new Date();

      return {
        ...partial,
        checkedAt: now.toISOString(),
        expiresAt: expiryFromTier(partial.riskTier, now),
      };
    } catch (error) {
      lastError = error;

      if (error instanceof KycCheckTimeoutError && attempt < MAX_RETRIES) {
        await sleep(RETRY_BASE_MS * Math.pow(2, attempt));
        continue;
      }

      if (error instanceof KycCheckError) throw error;

      throw new KycCheckError(
        error instanceof Error ? error.message : "Unknown KYC check error",
        error,
      );
    }
  }

  throw new KycCheckTimeoutError(
    `KYC check failed after ${MAX_RETRIES + 1} attempt(s)`,
    lastError,
  );
}
