import { cn } from '../../lib/cn'

export default function Card({
  titulo,
  subtitulo,
  footer,
  interativo = false,
  className,
  children,
}) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-2xl border border-slate-200 bg-white shadow-card transition',
        interativo &&
          'hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-indigo-500',
        className,
      )}
    >
      <div className="flex flex-col gap-1 p-5 sm:p-6">
        {titulo && (
          <h3 className="text-base font-semibold text-slate-900">{titulo}</h3>
        )}
        {subtitulo && (
          <p className="text-sm leading-relaxed text-slate-600">{subtitulo}</p>
        )}
        {children}
      </div>

      {footer && (
        <div className="mt-auto border-t border-slate-200 bg-slate-50/60 px-5 py-3.5 text-sm text-slate-600 sm:px-6">
          {footer}
        </div>
      )}
    </div>
  )
}
