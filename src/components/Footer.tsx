const FOOTER_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-blue-950">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              Freight<span className="text-blue-300">AI</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-blue-300">
              AI-powered tools for freight forwarders. Singapore-first.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer" className="flex gap-6">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-blue-300 transition hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-blue-900 pt-8">
          <div className="flex flex-col gap-1 text-xs text-blue-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} FreightAI. All rights reserved.</p>
            <div className="flex flex-col gap-0.5 sm:items-end">
              {/* Singapore registration details to be updated once ACRA registration is complete */}
              <p>Registered in Singapore · UEN: Pending ACRA registration</p>
              <p>
                Financial services references comply with MAS guidelines and
                applicable Singapore law.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
