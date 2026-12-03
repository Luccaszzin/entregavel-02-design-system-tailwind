import Badge from './ui/Badge'

const SECOES = [
  { id: 'button', rotulo: 'Button' },
  { id: 'badge', rotulo: 'Badge' },
  { id: 'input', rotulo: 'Input' },
  { id: 'card', rotulo: 'Card' },
  { id: 'alert', rotulo: 'Alert' },
  { id: 'composicao', rotulo: 'Composição' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-lg font-bold text-white shadow-sm">
            R
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900">
              Trilha React
            </span>
            <span className="block text-xs text-slate-500">Design System</span>
          </span>
        </a>

        <nav
          aria-label="Seções da vitrine"
          className="order-3 flex w-full flex-wrap items-center gap-1 text-sm sm:w-auto lg:order-2 lg:ml-6"
        >
          {SECOES.map((secao) => (
            <a
              key={secao.id}
              href={`#${secao.id}`}
              className="rounded-lg px-3 py-1.5 font-medium text-slate-600 transition hover:bg-slate-100 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {secao.rotulo}
            </a>
          ))}
        </nav>

        <Badge variant="brand" size="sm" className="order-2 ml-auto lg:order-3 lg:ml-0">
          Entregável 2 · Semana 09
        </Badge>
      </div>
    </header>
  )
}
