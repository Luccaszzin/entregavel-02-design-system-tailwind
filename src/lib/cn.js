import clsx from 'clsx'

/**
 * Junta classes condicionais em uma única string.
 * Aceita strings, arrays, objetos e valores falsos (que são ignorados).
 */
export const cn = (...classes) => clsx(classes)
