const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="/"
          className="text-lg font-bold tracking-tight text-slate-900 transition hover:opacity-80"
          aria-label="FreightAI home"
        >
          Freight<span className="text-blue-600">AI</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              {label}
            </a>
          ))}
          <a
            href="#features"
            className="rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
          >
            Get early access
          </a>
        </nav>
      </div>
    </header>
  );
}
