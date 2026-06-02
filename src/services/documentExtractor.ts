/**
 * Document extraction service — MOCK MODE.
 *
 * Returns a realistic fixed response without calling the Anthropic API.
 * To restore live extraction, replace `attemptExtraction` with the real
 * implementation (re-add the Anthropic SDK, system-prompt caching, and
 * the retry logic that catches APIConnectionTimeoutError).
 *
 * Error hierarchy (unchanged — route.ts and callers depend on these classes):
 *   DocumentExtractionError         ← base
 *   ├─ DocumentExtractionTimeoutError
 *   ├─ DocumentExtractionParseError
 *   └─ DocumentExtractionAPIError
 */

import type { DocumentExtraction } from "@/types/document-extraction";
import type { Incoterm } from "@/types/shipment";

// ─── Constants ───────────────────────────────────────────────────────────────

const MODEL = "mock" as const;
const MAX_RETRIES = 2;
const RETRY_BASE_MS = 1_000;

// ─── Error types ─────────────────────────────────────────────────────────────

export class DocumentExtractionError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = "DocumentExtractionError";
  }
}

export class DocumentExtractionTimeoutError extends DocumentExtractionError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = "DocumentExtractionTimeoutError";
  }
}

export class DocumentExtractionParseError extends DocumentExtractionError {
  constructor(message: string, public readonly rawOutput: string, cause?: unknown) {
    super(message, cause);
    this.name = "DocumentExtractionParseError";
  }
}

export class DocumentExtractionAPIError extends DocumentExtractionError {
  constructor(
    message: string,
    public readonly statusCode: number | undefined,
    cause?: unknown,
  ) {
    super(message, cause);
    this.name = "DocumentExtractionAPIError";
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─── Mock responses ───────────────────────────────────────────────────────────

interface MockResponse {
  readonly shipperName: string;
  readonly consignee: string;
  readonly cargoDescription: string;
  readonly weightKg: number;
  readonly volumeCBM: number;
  readonly originPort: string;
  readonly destinationPort: string;
  readonly incoterm: Incoterm;
  readonly paymentTerms: string;
  readonly blNumber: string;
}

const MOCK_RESPONSES: readonly MockResponse[] = [
  {
    shipperName: "Singapore Commodities Pte Ltd",
    consignee: "Rotterdam Bulk Imports BV",
    cargoDescription: "RBD Palm Olein, Grade A, 25 kg polybags in 40' reefer",
    weightKg: 22_000,
    volumeCBM: 48.5,
    originPort: "Singapore (SGSIN)",
    destinationPort: "Rotterdam (NLRTM)",
    incoterm: "FOB",
    paymentTerms: "Irrevocable Letter of Credit, 60 days from BL date",
    blNumber: `SGSIN-MOCK-${Date.now()}`,
  },
  {
    shipperName: "Vietnam Seafood Export JSC",
    consignee: "Tokyo Fish Market Co. Ltd",
    cargoDescription: "Frozen White-leg Shrimp HOSO IQF, 2 kg/bag, 10 bags/carton",
    weightKg: 15_500,
    volumeCBM: 38.2,
    originPort: "Ho Chi Minh City (VNSGN)",
    destinationPort: "Tokyo (JPTYO)",
    incoterm: "CIF",
    paymentTerms: "T/T 30% advance, 70% against documents",
    blNumber: `VNSGN-MOCK-${Date.now()}`,
  },
  {
    shipperName: "Malaysia Rubber Industries Bhd",
    consignee: "Hamburg Chemicals GmbH",
    cargoDescription: "Standard Malaysian Rubber SMR 20, bale form, 33.33 kg/bale",
    weightKg: 20_000,
    volumeCBM: 55.0,
    originPort: "Port Klang (MYPKG)",
    destinationPort: "Hamburg (DEHAM)",
    incoterm: "CFR",
    paymentTerms: "Open Account, 45 days EOM",
    blNumber: `MYPKG-MOCK-${Date.now()}`,
  },
] as const;

// ─── Mock extraction ──────────────────────────────────────────────────────────

async function attemptExtraction(rawText: string): Promise<DocumentExtraction> {
  await sleep(500);

  const seed = rawText.length % MOCK_RESPONSES.length;
  const mock = MOCK_RESPONSES[seed] ?? MOCK_RESPONSES[0];
  if (!mock) {
    throw new DocumentExtractionError("Mock response array is empty");
  }

  return {
    ...mock,
    extractedAt: new Date().toISOString(),
    model: MODEL,
  };
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Extract structured freight document data from raw text.
 *
 * MOCK MODE — returns a fixed realistic response after ~500 ms.
 *
 * @param rawText - Raw string content of a BL, commercial invoice, or packing list.
 * @returns A fully typed `DocumentExtraction` object.
 * @throws {DocumentExtractionError} On empty input or unexpected failures.
 */
export async function extractDocumentFields(
  rawText: string,
): Promise<DocumentExtraction> {
  if (!rawText.trim()) {
    throw new DocumentExtractionError("rawText must not be empty");
  }

  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await attemptExtraction(rawText);
    } catch (error) {
      lastError = error;

      if (error instanceof DocumentExtractionTimeoutError && attempt < MAX_RETRIES) {
        await sleep(RETRY_BASE_MS * Math.pow(2, attempt));
        continue;
      }

      if (error instanceof DocumentExtractionError) throw error;

      throw new DocumentExtractionError(
        error instanceof Error ? error.message : "Unknown extraction error",
        error,
      );
    }
  }

  throw new DocumentExtractionTimeoutError(
    `Extraction failed after ${MAX_RETRIES + 1} attempt(s)`,
    lastError,
  );
}
