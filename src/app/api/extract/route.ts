/**
 * POST /api/extract
 *
 * Accepts: { text: string }  — raw contents of a freight document (BL, invoice…)
 * Returns: DocumentExtraction JSON on success
 *          { error: string }  with an appropriate HTTP status on failure
 *
 * HTTP status mapping:
 *   400  invalid request body (not JSON, missing text, empty text)
 *   408  extraction timed out after all retries
 *   422  model returned malformed JSON (extraction parse failure)
 *   502  upstream Anthropic API error
 *   500  unexpected internal error
 */

import { NextRequest, NextResponse } from "next/server";
import {
  extractDocumentFields,
  DocumentExtractionTimeoutError,
  DocumentExtractionParseError,
  DocumentExtractionAPIError,
  DocumentExtractionError,
} from "@/services/documentExtractor";
import type { DocumentExtraction } from "@/types/document-extraction";

/** Shape of a successful response body. */
type ExtractSuccessResponse = DocumentExtraction;

/** Shape of an error response body. */
interface ExtractErrorResponse {
  readonly error: string;
}

export async function POST(
  request: NextRequest,
): Promise<NextResponse<ExtractSuccessResponse | ExtractErrorResponse>> {
  // ── 1. Parse and validate the request body ────────────────────────────────

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ExtractErrorResponse>(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json<ExtractErrorResponse>(
      { error: "Request body must be a JSON object" },
      { status: 400 },
    );
  }

  const bodyObj = body as Record<string, unknown>;

  if (typeof bodyObj.text !== "string") {
    return NextResponse.json<ExtractErrorResponse>(
      { error: 'Request body must include a "text" field of type string' },
      { status: 400 },
    );
  }

  const { text } = bodyObj as { text: string };

  if (!text.trim()) {
    return NextResponse.json<ExtractErrorResponse>(
      { error: '"text" must not be empty' },
      { status: 400 },
    );
  }

  // ── 2. Run extraction ─────────────────────────────────────────────────────

  try {
    const extraction = await extractDocumentFields(text);
    return NextResponse.json<ExtractSuccessResponse>(extraction, { status: 200 });
  } catch (error) {
    // ── 3. Map typed service errors to HTTP status codes ──────────────────

    if (error instanceof DocumentExtractionTimeoutError) {
      return NextResponse.json<ExtractErrorResponse>(
        { error: "Document extraction timed out — please try again shortly" },
        { status: 408 },
      );
    }

    if (error instanceof DocumentExtractionParseError) {
      return NextResponse.json<ExtractErrorResponse>(
        {
          error:
            "The AI model returned an unexpected response format. " +
            "Please retry with a clearer document.",
        },
        { status: 422 },
      );
    }

    if (error instanceof DocumentExtractionAPIError) {
      return NextResponse.json<ExtractErrorResponse>(
        { error: "Upstream AI service error — please try again shortly" },
        { status: 502 },
      );
    }

    if (error instanceof DocumentExtractionError) {
      // Base class catches misconfiguration (missing API key) and similar.
      const message =
        error.message.includes("ANTHROPIC_API_KEY")
          ? "Server configuration error — API key not set"
          : "Document extraction failed — please try again";

      return NextResponse.json<ExtractErrorResponse>(
        { error: message },
        { status: 500 },
      );
    }

    // Truly unexpected error — don't leak internal details.
    console.error("[/api/extract] Unexpected error:", error);
    return NextResponse.json<ExtractErrorResponse>(
      { error: "An unexpected error occurred" },
      { status: 500 },
    );
  }
}
