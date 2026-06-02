/**
 * Shared types for the AI services FreightAI offers to freight forwarders.
 * Co-located with the service domain per project conventions.
 */

export interface AIService {
  /** Stable identifier, used for keys and future routing (e.g. `/services/{id}`). */
  readonly id: string;
  /** Short marketing title shown on the service card. */
  readonly title: string;
  /** One-to-two sentence description of the value the service delivers. */
  readonly description: string;
  /** Optional emoji or short glyph used as a lightweight visual marker. */
  readonly icon?: string;
}
