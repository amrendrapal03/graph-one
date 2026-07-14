export function parseLimit(value: string | null | undefined, defaultVal = 10, max = 50): number {
  const n = Number(value ?? defaultVal)
  if (Number.isInteger(n) && n > 0 && n <= max) return n
  return defaultVal
}

export default parseLimit
