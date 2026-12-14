export function parseBookingDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null

  const [, yearText, monthText, dayText] = match
  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)
  const date = new Date(year, month - 1, day)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

export function makeBookingMessage(name: string, eventDate: Date, event: string) {
  return [
    'Hello Classic Beauty Salon, I would like to book a date.',
    name.trim() ? `Name: ${name.trim()}` : '',
    `Event date: ${new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(eventDate)}`,
    `Type of function: ${event}`,
  ]
    .filter(Boolean)
    .join('\n')
}
