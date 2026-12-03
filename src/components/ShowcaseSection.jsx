export default function ShowcaseSection({ id, titulo, descricao, children }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {titulo}
        </h2>
        {descricao && (
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
            {descricao}
          </p>
        )}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}
