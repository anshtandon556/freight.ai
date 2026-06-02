export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-lg font-bold tracking-tight text-slate-900">
          Freight<span className="text-sky-600">AI</span>
        </span>
        <nav aria-label="Primary">
          <a
            href="#services"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            Services
          </a>
        </nav>
      </div>
    </header>
  );
}
