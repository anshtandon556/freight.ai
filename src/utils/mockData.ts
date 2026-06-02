/**
 * Mock shipment data for UI development.
 *
 * All five records represent real Singapore-adjacent trade lanes. Replace with
 * live API/database calls before going to production.
 *
 * Carriers: Maersk, Evergreen, CMA CGM, OOCL, Hapag-Lloyd — the five largest
 * container shipping lines by TEU capacity as of 2026.
 */

import type { Shipment, ShipmentStatus } from "@/types/shipment";

const ACTIVE_STATUSES = new Set<ShipmentStatus>(["booked", "in-transit", "at-port"]);

export const MOCK_SHIPMENTS: readonly Shipment[] = [
  {
    id: "shp-001",
    blNumber: "MAEU-SGSIN-260112",
    status: "in-transit",
    origin: { port: "Singapore", countryCode: "SG" },
    destination: { port: "Rotterdam", countryCode: "NL" },
    incoterm: "FOB",
    cargoDescription: "RBD Palm Olein, Grade A, 25 kg polybags",
    weightKg: 22_000,
    volumeCBM: 48.5,
    carrier: "Maersk",
    etd: "2026-01-12",
    eta: "2026-02-18",
  },
  {
    id: "shp-002",
    blNumber: "EGLV-MYPKG-260115",
    status: "booked",
    origin: { port: "Port Klang", countryCode: "MY" },
    destination: { port: "Osaka", countryCode: "JP" },
    incoterm: "CIF",
    cargoDescription: "Standard Malaysian Rubber SMR 20, 33.33 kg bales",
    weightKg: 18_000,
    volumeCBM: 52.0,
    carrier: "Evergreen",
    etd: "2026-01-22",
    eta: "2026-02-10",
  },
  {
    id: "shp-003",
    blNumber: "CMDU-VNSGN-260108",
    status: "at-port",
    origin: { port: "Ho Chi Minh City", countryCode: "VN" },
    destination: { port: "Singapore", countryCode: "SG" },
    incoterm: "DAP",
    cargoDescription: "Frozen White-leg Shrimp HOSO IQF, 2 kg bags",
    weightKg: 14_500,
    volumeCBM: 36.8,
    carrier: "CMA CGM",
    etd: "2026-01-08",
    eta: "2026-01-14",
  },
  {
    id: "shp-004",
    blNumber: "OOLU-SGSIN-260101",
    status: "delivered",
    origin: { port: "Singapore", countryCode: "SG" },
    destination: { port: "Mumbai", countryCode: "IN" },
    incoterm: "CFR",
    cargoDescription: "Semiconductor test equipment, palletised, fragile",
    weightKg: 3_200,
    volumeCBM: 18.4,
    carrier: "OOCL",
    etd: "2026-01-01",
    eta: "2026-01-12",
  },
  {
    id: "shp-005",
    status: "draft",
    origin: { port: "Bangkok", countryCode: "TH" },
    destination: { port: "Hamburg", countryCode: "DE" },
    incoterm: "FOB",
    cargoDescription: "Frozen Cassava Chips, bulk, food-grade containers",
    weightKg: 25_000,
    volumeCBM: 62.0,
    carrier: "Hapag-Lloyd",
    etd: "2026-02-05",
    eta: "2026-03-18",
  },
] as const;

/** Summary stats derived from mock shipments — replace with API calls in production. */
export const MOCK_STATS = {
  /** Shipments currently moving or awaiting clearance. */
  activeShipments: MOCK_SHIPMENTS.filter((s) => ACTIVE_STATUSES.has(s.status)).length,

  /** Documents uploaded but not yet reviewed by a human. Hard-coded for mock. */
  documentsPendingReview: 3,

  /** Anthropic API calls consumed this billing month. Hard-coded for mock. */
  aiRequestsThisMonth: 12,
} as const;
