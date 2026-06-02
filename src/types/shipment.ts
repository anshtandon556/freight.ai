/**
 * Shipment domain types.
 *
 * A Shipment is the core entity in the FreightAI platform — it represents a
 * single cargo movement from origin to destination, arranged by a freight
 * forwarder on behalf of a shipper.
 */

/**
 * Incoterms 2020 (ICC rules) define which party — buyer or seller — bears
 * cost, risk, and responsibility at each stage of an international shipment.
 *
 * Subset of the 11 official terms; extend as needed.
 * - FOB: Free On Board — seller delivers to origin port; buyer pays freight/insurance onward.
 * - CIF: Cost, Insurance, Freight — seller pays to destination port.
 * - EXW: Ex Works — buyer responsible from seller's premises.
 * - DDP: Delivered Duty Paid — seller responsible all the way to buyer's door, incl. customs.
 * - CFR: Cost and Freight — seller pays freight but not insurance.
 * - DAP: Delivered at Place — seller delivers to named destination, buyer handles import duties.
 */
export type Incoterm = "FOB" | "CIF" | "EXW" | "DDP" | "CFR" | "DAP";

/**
 * Lifecycle stages of a shipment from booking through final delivery.
 *
 * - draft:      Quote requested or booking not yet confirmed.
 * - booked:     Space confirmed with carrier; BL (Bill of Lading) not yet issued.
 * - in-transit: Cargo departed origin port / warehouse.
 * - at-port:    Arrived at destination port; pending customs clearance.
 * - delivered:  Final delivery confirmed; BL surrendered.
 * - cancelled:  Shipment cancelled before departure.
 */
export type ShipmentStatus =
  | "draft"
  | "booked"
  | "in-transit"
  | "at-port"
  | "delivered"
  | "cancelled";

/**
 * A named location — port, city, or country — for origin/destination fields.
 * Using an object rather than a raw string keeps future geo-coding straightforward.
 */
export interface ShipmentLocation {
  /** UN/LOCODE or free-text port name, e.g. "SGSIN" or "Singapore". */
  readonly port: string;
  /** ISO 3166-1 alpha-2 country code, e.g. "SG", "CN", "US". */
  readonly countryCode: string;
}

/**
 * A freight shipment arranged by a forwarder on behalf of a shipper.
 */
export interface Shipment {
  /** UUID — stable identifier for this shipment record. */
  readonly id: string;

  /** Current lifecycle stage of the shipment. */
  status: ShipmentStatus;

  /** Port/city where cargo is loaded onto the vessel. */
  readonly origin: ShipmentLocation;

  /** Port/city where cargo is discharged and delivered to the buyer. */
  readonly destination: ShipmentLocation;

  /**
   * Incoterm agreed between buyer and seller.
   * Determines cost, risk, and insurance split. Always clarify with
   * counterparty before quoting — the wrong term shifts downside exposure.
   */
  readonly incoterm: Incoterm;

  /** Plain-language description of the goods: commodity, grade, packaging. */
  readonly cargoDescription: string;

  /**
   * Gross weight of the cargo in kilograms.
   * Used for freight cost calculation and document accuracy.
   */
  readonly weightKg: number;

  /**
   * Volume of the cargo in cubic metres (CBM — Cubic Metre).
   * Along with weight, determines whether freight is charged on a weight or
   * volume basis (whichever yields higher revenue for the carrier).
   */
  readonly volumeCBM: number;

  /** Name of the ocean or air carrier (shipping line or airline). */
  readonly carrier: string;

  /**
   * Bill of Lading number (BL — the legal contract between shipper and carrier;
   * also a title document that controls ownership of the goods in transit).
   * Optional until the BL is issued by the carrier post-booking.
   */
  readonly blNumber?: string;

  /**
   * Estimated Time of Departure from origin port.
   * ISO 8601 date string (YYYY-MM-DD). Keep in sync with carrier's schedule.
   */
  readonly etd: string;

  /**
   * Estimated Time of Arrival at destination port.
   * ISO 8601 date string (YYYY-MM-DD). Late ETAs can trigger demurrage
   * (port storage fees beyond the free period) — monitor proactively.
   */
  readonly eta: string;
}
