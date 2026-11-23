// Beräknad gångtid för en guide. Reglerna kommer från redaktionen och står i docs/gangtid.md.

const MINUTES_PER_KM = 15
const FACTOR: Record<string, number> = { lätt: 1, medel: 1.25, svår: 1.5 }
const LONG_TOUR_KM = 15
const BREAK_MINUTES = 30

/** Gångtiden i minuter för en guide med given längd och svårighetsgrad */
export const walkingMinutes = (lengthKm: number, difficulty: string): number => {
  const factor = FACTOR[difficulty] ?? 1
  let minutes = lengthKm * MINUTES_PER_KM * factor
  if (lengthKm > LONG_TOUR_KM) minutes += BREAK_MINUTES
  return Math.round(minutes / 15) * 15
}

/** 150 → "2 h 30 min", 45 → "45 min", 180 → "3 h" */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}
