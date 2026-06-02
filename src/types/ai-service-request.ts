/**
 * AIServiceRequest domain types.
 *
 * Every time a user invokes one of the five FreightAI services, a request
 * record is created so results can be retrieved, audited, and fed into
 * downstream workflows (e.g. a compliance check output attached to a shipment).
 */

/**
 * The five AI services FreightAI provides.
 * Values mirror the `id` field of `AIService` in `src/config/services.ts`
 * so the two stay in sync — if a service is added there, add it here.
 */
export type AIServiceType =
  | "documentation"
  | "rate-intelligence"
  | "tracking-insights"
  | "compliance"
  | "market-research";

/**
 * Lifecycle state of an AI service request.
 *
 * - queued:     Request received; waiting for an AI worker to pick it up.
 * - processing: AI model is actively generating a response.
 * - completed:  `outputText` is populated and ready for the user.
 * - failed:     Processing encountered an error; `outputText` will be absent.
 */
export type AIServiceRequestStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed";

/**
 * A single invocation of one of the FreightAI AI services.
 *
 * Input/output are plain text to keep the interface flexible — structured
 * extraction from `outputText` is handled in the relevant service module.
 */
export interface AIServiceRequest {
  /** UUID — stable identifier for this request. */
  readonly id: string;

  /**
   * Which AI service was invoked.
   * Determines the prompt template, model parameters, and expected output shape.
   */
  readonly type: AIServiceType;

  /**
   * The raw text input provided by the user or an upstream workflow.
   * For documentation requests this might be a draft; for rate-intelligence
   * it might be a lane description; for compliance it might be a company name.
   */
  readonly inputText: string;

  /**
   * The AI-generated response text.
   * Absent until the request reaches "completed" status.
   * Never present if status is "failed".
   */
  readonly outputText?: string;

  /** Current processing state of the request. */
  status: AIServiceRequestStatus;

  /**
   * ISO 8601 timestamp when the request was created.
   * Used for audit trails and rate-limiting.
   */
  readonly createdAt: string;
}
