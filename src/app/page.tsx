import { WaitlistForm } from "@/components/WaitlistForm";

// ---------------------------------------------------------------------------
// Feature card data
// ---------------------------------------------------------------------------

interface Feature {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: React.ReactNode;
}

function DocumentIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

const FEATURES: readonly Feature[] = [
  {
    id: "document-extraction",
    title: "AI Document Extraction",
    description:
      "Upload Bills of Lading (BL — the legal contract between shipper and carrier), commercial invoices, and packing lists. Our AI extracts and validates every field in seconds, flagging discrepancies before they reach customs.",
    icon: <DocumentIcon />,
  },
  {
    id: "rate-intelligence",
    title: "Freight Rate Intelligence",
    description:
      "Live benchmarking across carriers and trade lanes — so you know your spread (the margin between buy and sell price) before you quote. Stop leaving money on the table with stale rate cards.",
    icon: <ChartIcon />,
  },
  {
    id: "compliance-checker",
    title: "Compliance Checker",
    description:
      "Automated KYC (Know Your Customer) and AML (Anti-Money Laundering) screening of counterparties against MAS guidelines and ACRA records. Every check produces an audit trail you can show regulators.",
    icon: <ShieldIcon />,
  },
] as const;

// ---------------------------------------------------------------------------
// How it works step data
// ---------------------------------------------------------------------------

interface Step {
  readonly number: number;
  readonly title: string;
  readonly description: string;
}

const HOW_IT_WORKS_STEPS: readonly Step[] = [
  {
    number: 1,
    title: "Upload your documents",
    description:
      "Drag in your BLs, invoices, packing lists, or certificates of origin — PDF, image, or Excel. No reformatting required.",
  },
  {
    number: 2,
    title: "AI extracts and analyses",
    description:
      "Our models parse every field, cross-check for errors, run compliance lookups, and pull live rate benchmarks — in under a minute.",
  },
  {
    number: 3,
    title: "Get actionable insights",
    description:
      "Receive a structured report: validated fields, rate comparison, compliance status, and flagged risks — ready to act on or share with your client.",
  },
] as const;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-blue-950">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-blue-400">
            Singapore-first · Built for freight forwarders
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            AI-Powered Tools for{" "}
            <span className="text-blue-300">Freight Forwarders</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
            FreightAI automates the work that slows deals down — document
            extraction, rate benchmarking, and compliance checks — so you
            protect your margins and close faster.
          </p>
          <div className="mt-10 flex justify-center">
            <WaitlistForm />
          </div>
          <p className="mt-4 text-xs text-blue-400">
            Early access · No credit card required
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
              What we do
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Built for how freight actually works
            </h2>
            <p className="mt-3 text-slate-600">
              Every feature is designed around a real operational pain point —
              not a generic AI demo.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-200 hover:shadow-md"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950 text-white">
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
              How it works
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              From upload to insight in minutes
            </h2>
            <p className="mt-3 text-slate-600">
              No training, no integration work, no new workflow to learn. If you
              can send an email, you can use FreightAI.
            </p>
          </div>

          <ol className="relative grid gap-10 sm:grid-cols-3">
            {/* Connector line — visible on sm+ screens */}
            <li className="pointer-events-none absolute left-0 right-0 top-5 hidden border-t border-dashed border-slate-300 sm:block" aria-hidden="true" />

            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="mb-5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-950 text-sm font-bold text-white ring-4 ring-slate-50">
                  {step.number}
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-950">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Ready to move faster?
          </h2>
          <p className="mt-4 text-blue-200">
            Join freight forwarders in Singapore and across Asia who are already
            on the early-access list.
          </p>
          <div className="mt-8 flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
