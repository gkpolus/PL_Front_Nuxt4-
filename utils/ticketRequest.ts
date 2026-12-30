let inFlight = false

export function createRequestKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function beginTicketSubmit() {
  if (inFlight) return false
  inFlight = true
  return true
}

export function endTicketSubmit() {
  inFlight = false
}
