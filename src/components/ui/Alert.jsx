import { cn } from '../../lib/cn'

const VARIANTES = {
  success: {
    papel: 'status',
    icone: '✅',
    caixa: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    titulo: 'text-emerald-900',
    texto: 'text-emerald-800',
    fechar: 'hover:bg-emerald-100 focus-visible:ring-emerald-500',
  },
  error: {
    papel: 'alert',
    icone: '⛔',
    caixa: 'border-red-200 bg-red-50 text-red-900',
    titulo: 'text-red-900',
    texto: 'text-red-800',
    fechar: 'hover:bg-red-100 focus-visible:ring-red-500',
  },
  warning: {
    papel: 'alert',
    icone: '⚠️',
    caixa: 'border-amber-200 bg-amber-50 text-amber-900',
    titulo: 'text-amber-900',
    texto: 'text-amber-800',
    fechar: 'hover:bg-amber-100 focus-visible:ring-amber-500',
  },
  info: {
    papel: 'status',
    icone: 'ℹ️',
    caixa: 'border-sky-200 bg-sky-50 text-sky-900',
    titulo: 'text-sky-900',
    texto: 'text-sky-800',
    fechar: 'hover:bg-sky-100 focus-visible:ring-sky-500',
  },
}

export default function Alert({
  variant = 'info',
  titulo,
  onClose,
  className,
  children,
}) {
  const v = VARIANTES[variant] ?? VARIANTES.info

  return (
    <div
      role={v.papel}
      className={cn(
        'flex items-start gap-3 rounded-2xl border p-4 shadow-sm',
        v.caixa,
        className,
      )}
    >
      <span aria-hidden="true" className="mt-0.5 text-lg leading-none">
        {v.icone}
      </span>

      <div className={cn('flex-1', v.texto)}>
        {titulo && (
          <p className={cn('text-sm font-semibold', v.titulo)}>{titulo}</p>
        )}
        {children && (
          <div className={cn('text-sm leading-relaxed', titulo && 'mt-1')}>
            {children}
          </div>
        )}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className={cn(
            '-mr-1 -mt-1 rounded-lg p-1.5 text-base leading-none transition focus-visible:outline-none focus-visible:ring-2',
            v.fechar,
          )}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  )
}
