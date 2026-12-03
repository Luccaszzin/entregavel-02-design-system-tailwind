import { cn } from '../../lib/cn'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

/**
 * Cada variante é uma string literal e completa.
 * O Tailwind só gera as classes que aparecem escritas por extenso no código,
 * por isso nada de `bg-${cor}-500`.
 */
const VARIANTES = {
  primary: 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800',
  secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:bg-slate-300',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-800',
  ghost: 'bg-transparent text-indigo-700 hover:bg-indigo-50 active:bg-indigo-100',
  outline:
    'border border-slate-300 bg-white text-slate-700 shadow-sm hover:border-indigo-400 hover:text-indigo-700 active:bg-slate-50',
}

const TAMANHOS = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className,
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        BASE,
        VARIANTES[variant] ?? VARIANTES.primary,
        TAMANHOS[size] ?? TAMANHOS.md,
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
