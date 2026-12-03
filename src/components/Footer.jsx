export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            R
          </span>
          <p className="text-sm leading-relaxed text-slate-600">
            <span className="font-semibold text-slate-900">Trilha React</span> ·
            Desenvolvimento de Interfaces Dinâmicas e Reativas
            <span className="block text-xs text-slate-500">
              Entregável 2 — Design System com Tailwind (Semana 09) · Lucas
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
          <a
            href="https://github.com/Luccaszzin/entregavel-02-design-system-tailwind"
            className="rounded-lg px-2 py-1 transition hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Repositório
          </a>
          <a
            href="https://github.com/Luccaszzin"
            className="rounded-lg px-2 py-1 transition hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            GitHub
          </a>
          <span className="text-xs text-slate-400">2025</span>
        </div>
      </div>
    </footer>
  )
}
