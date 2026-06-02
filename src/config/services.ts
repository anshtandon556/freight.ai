import type { AIService } from "@/types/services";

/**
 * The five AI services FreightAI offers. Singapore-first positioning:
 * compliance references default to MAS/ACRA and Singapore trade regulations.
 */
export const AI_SERVICES: readonly AIService[] = [
  {
    id: "documentation",
    title: "Documentation Automation",
    description:
      "Generate and validate Bills of Lading (BL — the legal contract between shipper and carrier), commercial invoices, and packing lists in minutes instead of hours.",
    icon: "📄",
  },
  {
    id: "rate-intelligence",
    title: "Rate Intelligence",
    description:
      "Live freight-rate benchmarking across carriers and lanes so you quote with confidence and protect your spread (the margin between buy and sell price).",
    icon: "📊",
  },
  {
    id: "tracking-insights",
    title: "Shipment Tracking Insights",
    description:
      "Predictive ETAs and demurrage-risk alerts (fees charged when cargo sits at port beyond the free period) — surfaced before they cost you money.",
    icon: "🛰️",
  },
  {
    id: "compliance",
    title: "Compliance Checks",
    description:
      "Automated KYC/AML screening of counterparties against MAS guidelines and ACRA records, with a clear audit trail for every check.",
    icon: "🛡️",
  },
  {
    id: "market-research",
    title: "Market Research",
    description:
      "AI-curated commodity, freight, and FX intelligence with cited sources — turning market noise into decisions you can defend.",
    icon: "🔎",
  },
] as const;
