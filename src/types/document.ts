/**
 * Document domain types.
 *
 * Documents are the paper trail of a freight shipment — Bills of Lading,
 * commercial invoices, packing lists, certificates of origin, and more.
 * FreightAI's documentation service extracts structured data from uploaded
 * files so fields can be validated, cross-checked, and re-used downstream.
 */

/**
 * Recognised freight document types.
 *
 * - bill-of-lading:       BL — legal contract between shipper and carrier; also a
 *                         title document controlling ownership of goods in transit.
 * - commercial-invoice:   Invoice from seller to buyer; required for customs clearance.
 * - packing-list:         Itemised list of goods, quantities, and packaging.
 * - certificate-of-origin: Certifies the country where goods were manufactured.
 * - customs-declaration:  Filed with customs authority at import/export.
 * - insurance-certificate: Proof of cargo insurance cover (required under CIF terms).
 * - other:                Catch-all for documents that do not fit the above categories.
 */
export type DocumentType =
  | "bill-of-lading"
  | "commercial-invoice"
  | "packing-list"
  | "certificate-of-origin"
  | "customs-declaration"
  | "insurance-certificate"
  | "other";

/**
 * Structured fields extracted by the AI documentation service.
 *
 * Keys are field names (e.g. "blNumber", "consigneeName"); values are the
 * extracted string. Using `Record<string, string>` rather than a fixed
 * interface because each document type yields different fields — the service
 * module for each `DocumentType` is responsible for validating and typing
 * its own extracted output.
 */
export type ExtractedFields = Record<string, string>;

/**
 * A freight-related document uploaded to the platform.
 *
 * Documents are always linked to a Shipment — a document without a shipment
 * context cannot be validated or used in downstream compliance checks.
 */
export interface Document {
  /** UUID — stable identifier for this document record. */
  readonly id: string;

  /**
   * The Shipment this document belongs to.
   * References `Shipment.id` — enforce referential integrity in the service layer.
   */
  readonly shipmentId: string;

  /**
   * Category of freight document.
   * Determines which AI extraction template and validation rules are applied.
   */
  readonly type: DocumentType;

  /**
   * Original file name as uploaded by the user, e.g. "BL_SGSIN_20260601.pdf".
   * Stored for display and audit purposes; the canonical storage path is
   * managed separately by the file service.
   */
  readonly fileName: string;

  /**
   * ISO 8601 timestamp when the file was uploaded.
   * Used for audit trails and sorting in the document list view.
   */
  readonly uploadedAt: string;

  /**
   * Key-value pairs extracted from the document by the AI documentation service.
   * Populated after the extraction job completes; absent until then.
   * Always validate extracted values against the original file — AI extraction
   * can make errors on low-quality scans or non-standard layouts.
   */
  readonly extractedFields?: ExtractedFields;
}
