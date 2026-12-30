export function isBlank(value: unknown) {
  if (value === null || value === undefined) return true
  return String(value).trim().length === 0
}

export function missingRequired(values: unknown[]) {
  return values.some(isBlank)
}

export function invalidPhone(value: unknown) {
  const digits = String(value ?? '').replace(/\D/g, '')
  return digits.length < 10 || digits.length > 15
}
