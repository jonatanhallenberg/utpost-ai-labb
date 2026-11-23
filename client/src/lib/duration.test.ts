import { describe, it, expect } from 'vitest'
import { formatDuration } from './duration'

describe('formatDuration', () => {
  it('skriver timmar och minuter', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('utelämnar det som är noll', () => {
    expect(formatDuration(45)).toBe('45 min')
    expect(formatDuration(180)).toBe('3 h')
  })
})
