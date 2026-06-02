/**
 * Types for the AI document extraction service.
 *
 * The extractor parses raw freight document text (Bills of Lading, commercial
 * invoices, packing lists) and returns a structured `DocumentExtraction`
 * whose fields map 1:1 to what the Anthropic model returns as JSON.
 */

import type { Incoterm } from "./shipment";

/**
 * Structured data extracted from a freight document by the AI service.
 *
 * All domain fields are nullable — the AI will return `null` for any field it
 * cannot locate or is ambiguous in the source text. Callers must validate
 * extracted values against the original document before using them
 * in financial calculations or compliance records.
 */
export interface DocumentExtraction {
  /**
   * Name of the shipper (exporter / consignor) — the party sending the goods.
   * Cross-check against counterparty records before entering a new shipment.
   */
  readonly shipperName: string | null;

  /**
   * Name of the consignee (importer) — the party receiving the goods.
   * Triggers a KYC check if this is a new counterparty.
   */
  readonly consignee: string | null;

  /** Plain-language description of the goods: commodity, grade, packaging. */
  readonly cargoDescription: string | null;

  /**
   * Total gross weight in kilograms.
   * The AI normalises from lbs/MT/kg as stated in the document.
   * Verify against the physical cargo weight before finalising the BL.
   */
  readonly weightKg: number | null;

  /**
   * Total volume in cubic metres (CBM — Cubic Metre).
   * Used alongside weight to determine whether freight is charged on a
   * weight or volume basis (whichever is higher for the carrier).
   */
  readonly volumeCBM: number | null;

  /**
   * Port or city of loading — where the cargo is placed on the vessel.
   * Extracted verbatim from the document; may include a UN/LOCODE.
   */
  readonly originPort: string | null;

  /**
   * Port or city of discharge — where the cargo leaves the vessel.
   * Extracted verbatim from the document; may include a UN/LOCODE.
   */
  readonly destinationPort: string | null;

  /**
   * Incoterm agreed between buyer and seller (e.g. FOB, CIF, DDP).
   * Incoterms (ICC rules) define which party bears freight cost and risk at
   * each stage of the shipment. Extracted from the document and normalised
   * to the standard 3-letter ICC abbreviation. Null if not stated.
   */
  readonly incoterm: Incoterm | null;

  /**
   * Payment terms as stated in the document (e.g. "Letter of Credit",
   * "30 days from BL date", "T/T in advance"). Affects working capital
   * planning and counterparty risk exposure.
   */
  readonly paymentTerms: string | null;

  /**
   * Bill of Lading number (BL — the legal contract between shipper and
   * carrier; also the title document for the goods in transit).
   * Used to link this extraction to a Shipment record.
   */
  readonly blNumber: string | null;

  /** ISO 8601 timestamp when the extraction was performed. */
  readonly extractedAt: string;

  /** The exact Anthropic model that produced this extraction. */
  readonly model: string;
}

/**
 * The raw JSON shape returned by the AI model before normalisation.
 * All numeric fields arrive as `number | null` directly from the model.
 *
 * Internal — not exported from the types barrel.
 */
export interface RawExtractionPayload {
  readonly shipper_name: string | null;
  readonly consignee: string | null;
  readonly cargo_description: string | null;
  readonly weight_kg: number | null;
  readonly volume_cbm: number | null;
  readonly origin_port: string | null;
  readonly destination_port: string | null;
  readonly incoterm: string | null;
  readonly payment_terms: string | null;
  readonly bl_number: string | null;
}
