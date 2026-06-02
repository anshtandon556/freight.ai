import { AI_SERVICES } from "@/config/services";
import { ServiceCard } from "@/components/ServiceCard";

export default function HomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-sky-600">
            Singapore-first · Built for freight forwarders
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            AI that handles the paperwork, so you can focus on the deal
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            FreightAI automates documentation, rate intelligence, tracking,
            compliance, and market research — so you move faster while
            protecting your margins and your reputation.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#services"
              className="rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Explore the services
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-slate-900">
          Five services, one platform
        </h2>
        <p className="mb-10 max-w-2xl text-slate-600">
          Each service is designed to reduce manual work and surface risk before
          it costs you money.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AI_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
