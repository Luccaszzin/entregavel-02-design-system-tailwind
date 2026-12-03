import { useId } from 'react'
import { cn } from '../../lib/cn'

export default function Input({
  label,
  id,
  hint,
  erro = null,
  className,
  ...rest
}) {
  const idGerado = useId()
  const inputId = id ?? `campo-${idGerado}`

  const hintId = hint ? `${inputId}-hint` : undefined
  const erroId = erro ? `${inputId}-erro` : undefined
  // Com erro, a dica não é renderizada: só a mensagem de erro descreve o campo.
  const descritoPor = erro ? erroId : hintId

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        aria-invalid={erro ? 'true' : undefined}
        aria-describedby={descritoPor}
        className={cn(
          'block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100',
          erro
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500',
          className,
        )}
        {...rest}
      />

      {erro ? (
        <p
          id={erroId}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600"
        >
          <span aria-hidden="true">⛔</span>
          <span>{erro}</span>
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1.5 text-sm text-slate-500">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
