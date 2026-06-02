export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">
        <p>
          © {year} FreightAI · Singapore. AI-powered tooling for freight
          forwarders.
        </p>
        <p className="mt-1 text-xs">
          Compliance references default to MAS guidelines and ACRA requirements.
        </p>
      </div>
    </footer>
  );
}
