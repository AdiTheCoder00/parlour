import { describe, expect, it } from 'vitest'
import { makeBookingMessage, parseBookingDate } from './booking'

describe('parseBookingDate', () => {
  it('accepts a valid date and rejects impossible or malformed dates', () => {
    const date = parseBookingDate('2027-08-15')
    expect(date?.getFullYear()).toBe(2027)
    expect(date?.getMonth()).toBe(7)
    expect(date?.getDate()).toBe(15)
    expect(parseBookingDate('2027-02-31')).toBeNull()
    expect(parseBookingDate('not-a-date')).toBeNull()
  })
})

describe('makeBookingMessage', () => {
  it('includes the customer name, date, and event in the WhatsApp message', () => {
    const message = makeBookingMessage('  Asha  ', new Date(2027, 7, 15), 'Bridal makeup')
    expect(message).toContain('Name: Asha')
    expect(message).toContain('Event date: 15 August 2027')
    expect(message).toContain('Type of function: Bridal makeup')
  })

  it('omits a blank customer name', () => {
    const message = makeBookingMessage('  ', new Date(2027, 7, 15), 'Reception')
    expect(message).not.toContain('Name:')
  })
})
