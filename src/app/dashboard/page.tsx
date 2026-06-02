/**
 * Freight dashboard — overview of active shipments, document queue, and AI usage.
 * Server component: all data comes from mock utilities; no client state needed.
 */

import type { Metadata } from "next";
import type { Shipment, ShipmentStatus } from "@/types/shipment";
import { MOCK_SHIPMENTS, MOCK_STATS } from "@/utils/mockData";
import { formatCurrency } from "@/utils/format";

export const metadata: Metadata = {
  title: "Dashboard — FreightAI",
  description: "Overview of active shipments, pending documents, and AI usage.",
};

// ─── Sub-types ───────────────────────────────────────────────────────────────

interface StatCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly sublabel: string;
  readonly accent: "blue" | "amber" | "green";
}

interface StatusBadgeConfig {
  readonly label: string;
  readonly dot: string;
  readonly text: string;
  readonly bg: string;
}

// ─── Status badge config ─────────────────────────────────────────────────────

const STATUS_CONFIG: Record<ShipmentStatus, StatusBadgeConfig> = {
  draft: {
    label: "Draft",
    dot: "bg-slate-400",
    text: "text-slate-700",
    bg: "bg-slate-100",
  },
  booked: {
    label: "Booked",
    dot: "bg-blue-500",
    text: "text-blue-700",
    bg: "bg-blue-50",
  },
  "in-transit": {
    label: "In Transit",
    dot: "bg-amber-500",
    text: "text-amber-700",
    bg: "bg-amber-50",
  },
  "at-port": {
    label: "At Port",
    dot: "bg-purple-500",
    text: "text-purple-700",
    bg: "bg-purple-50",
  },
  delivered: {
    label: "Delivered",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  cancelled: {
    label: "Cancelled",
    dot: "bg-red-400",
    text: "text-red-700",
    bg: "bg-red-50",
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Format an ISO date string (YYYY-MM-DD) to "15 Feb 2026". */
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Country code → flag emoji. */
function countryFlag(code: string): string {
  return code
    .toUpperCase()
    .split("")
    .map((ch) => String.fromCodePoint(0x1f1e6 + ch.charCodeAt(0) - 65))
    .join("");
}

/** Determine if an ETA is overdue (past today) without trusting the client clock. */
function isOverdue(eta: string, status: ShipmentStatus): boolean {
  if (status === "delivered" || status === "cancelled") return false;
  return new Date(eta) < new Date("2026-06-02"); // pinned to session date
}

// ─── Components ──────────────────────────────────────────────────────────────

function StatCard({ label, value, sublabel, accent }: StatCardProps) {
  const accentClasses: Record<StatCardProps["accent"], string> = {
    blue: "border-t-blue-950 text-blue-950",
    amber: "border-t-amber-500 text-amber-600",
    green: "border-t-emerald-500 text-emerald-700",
  };

  return (
    <div
      className={`rounded-xl border border-slate-200 border-t-2 bg-white p-6 shadow-sm ${accentClasses[accent]}`}
    >
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={`mt-1 text-3xl font-bold ${accentClasses[accent]}`}>
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-400">{sublabel}</p>
    </div>
  );
}

function StatusBadge({ status }: { readonly status: ShipmentStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.bg} ${cfg.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}

function IncotermBadge({ term }: { readonly term: Shipment["incoterm"] }) {
  return (
    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-600">
      {term}
    </span>
  );
}

function RouteCell({ shipment }: { readonly shipment: Shipment }) {
  return (
    <span className="flex items-center gap-1.5 text-sm">
      <span title={shipment.origin.countryCode}>
        {countryFlag(shipment.origin.countryCode)}
      </span>
      <span className="font-medium text-slate-800">{shipment.origin.port}</span>
      <span className="text-slate-300">→</span>
      <span title={shipment.destination.countryCode}>
        {countryFlag(shipment.destination.countryCode)}
      </span>
      <span className="font-medium text-slate-800">{shipment.destination.port}</span>
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const shipments = MOCK_SHIPMENTS;
  const stats = MOCK_STATS;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* ── Page header ─────────────────────────────────────────────── */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              FreightAI Platform
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Shipment Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Singapore timezone · Mock data · {new Date("2026-06-02").toLocaleDateString("en-SG", { dateStyle: "long" })}
            </p>
          </div>

          {/* Upload Document CTA */}
          <a
            href="/upload"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-950"
            aria-label="Upload a freight document for AI extraction"
          >
            {/* Upload icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 3a.75.75 0 0 1 .75.75V8.5h3.75a.25.25 0 0 1 .177.427l-4.5 4.5a.25.25 0 0 1-.354 0l-4.5-4.5A.25.25 0 0 1 5.5 8.5h3.75V3.75A.75.75 0 0 1 10 3Z"
                clipRule="evenodd"
              />
              <path d="M3 13.75a.75.75 0 0 1 .75-.75h12.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" />
            </svg>
            Upload Document
          </a>
        </div>

        {/* ── Summary bar ─────────────────────────────────────────────── */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Active Shipments"
            value={stats.activeShipments}
            sublabel="Booked, in transit, or at port"
            accent="blue"
          />
          <StatCard
            label="Documents Pending Review"
            value={stats.documentsPendingReview}
            sublabel="Awaiting human sign-off"
            accent="amber"
          />
          <StatCard
            label="AI Requests This Month"
            value={stats.aiRequestsThisMonth}
            sublabel="Document extractions & checks"
            accent="green"
          />
        </div>

        {/* ── Shipments table ──────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Table header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Shipments</h2>
              <p className="text-xs text-slate-400">
                {shipments.length} total · {stats.activeShipments} active
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              All shipments
            </span>
          </div>

          {/* Scrollable table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="py-3 pl-6 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    BL Number
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Route
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Cargo
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    ETA
                  </th>
                  <th className="py-3 pl-3 pr-6 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Term
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shipments.map((shipment) => {
                  const overdue = isOverdue(shipment.eta, shipment.status);
                  return (
                    <tr
                      key={shipment.id}
                      className="transition-colors hover:bg-slate-50"
                    >
                      {/* BL Number */}
                      <td className="py-4 pl-6 pr-3">
                        {shipment.blNumber ? (
                          <span className="font-mono text-xs font-medium text-blue-950">
                            {shipment.blNumber}
                          </span>
                        ) : (
                          <span className="text-xs italic text-slate-400">
                            Pending
                          </span>
                        )}
                      </td>

                      {/* Route */}
                      <td className="px-3 py-4">
                        <RouteCell shipment={shipment} />
                      </td>

                      {/* Cargo description */}
                      <td className="px-3 py-4">
                        <span
                          className="block max-w-[220px] truncate text-sm text-slate-600"
                          title={shipment.cargoDescription}
                        >
                          {shipment.cargoDescription}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-400">
                          {formatCurrency(shipment.weightKg, { currency: "USD", locale: "en-SG" }
                          ).replace("$", "")} kg · {shipment.volumeCBM} CBM
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-3 py-4">
                        <StatusBadge status={shipment.status} />
                      </td>

                      {/* ETA */}
                      <td className="px-3 py-4">
                        <span
                          className={`text-sm font-medium ${
                            overdue ? "text-red-600" : "text-slate-700"
                          }`}
                        >
                          {formatDate(shipment.eta)}
                        </span>
                        {overdue && (
                          <span className="ml-1.5 text-xs font-semibold text-red-500">
                            OVERDUE
                          </span>
                        )}
                      </td>

                      {/* Incoterm */}
                      <td className="py-4 pl-3 pr-6">
                        <IncotermBadge term={shipment.incoterm} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="border-t border-slate-100 px-6 py-3">
            <p className="text-xs text-slate-400">
              Showing {shipments.length} of {shipments.length} shipments ·{" "}
              <span className="font-medium text-slate-500">Mock data</span> —
              wire to your database before going live.
            </p>
          </div>
        </div>

        {/* ── Weight + volume summary ──────────────────────────────────── */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Cargo Weight
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {(
                shipments.reduce((sum, s) => sum + s.weightKg, 0) / 1_000
              ).toFixed(1)}{" "}
              <span className="text-base font-normal text-slate-500">MT</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Metric tonnes across all {shipments.length} shipments
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Volume
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {shipments.reduce((sum, s) => sum + s.volumeCBM, 0).toFixed(1)}{" "}
              <span className="text-base font-normal text-slate-500">CBM</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Cubic metres — used to determine freight basis (weight vs. volume)
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
