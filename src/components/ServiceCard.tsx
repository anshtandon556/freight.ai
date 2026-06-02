import type { AIService } from "@/types/services";

interface ServiceCardProps {
  readonly service: AIService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      {service.icon ? (
        <span className="mb-4 text-3xl" aria-hidden="true">
          {service.icon}
        </span>
      ) : null}
      <h3 className="mb-2 text-lg font-semibold text-slate-900">
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed text-slate-600">
        {service.description}
      </p>
    </article>
  );
}
