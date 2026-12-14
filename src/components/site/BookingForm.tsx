import { useId, useMemo, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { functions, PHONE } from '@/data'

const dateWords = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function todayIso() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function readDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return null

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

export function BookingForm() {
  const id = useId()
  const min = useMemo(todayIso, [])
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [event, setEvent] = useState(functions[0])
  const [error, setError] = useState('')

  function handleSubmit(submitEvent: FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault()

    if (!date) {
      setError('Please choose your event date.')
      return
    }

    const chosen = readDate(date)
    if (!chosen) {
      setError('Please choose a valid date.')
      return
    }

    const earliest = readDate(min)
    if (!earliest || chosen < earliest) {
      setError('Please choose a date from today onward.')
      return
    }

    setError('')

    const lines = [
      'Hello Classic Beauty Salon, I would like to book a date.',
      name.trim() ? `Name: ${name.trim()}` : '',
      `Event date: ${dateWords.format(chosen)}`,
      `Type of function: ${event}`,
    ].filter(Boolean)

    const url = `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(lines.join('\n'))}`
    window.location.assign(url)
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="booking-grid">
        <div>
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(change) => setName(change.target.value)}
            className="border-white/25 text-paper placeholder:text-[#a98b96] focus-visible:border-tint focus-visible:ring-tint/40"
          />
        </div>

        <div>
          <Label htmlFor={`${id}-date`}>Event date</Label>
          <Input
            id={`${id}-date`}
            name="date"
            type="date"
            min={min}
            value={date}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(change) => {
              setDate(change.target.value)
              if (error) setError('')
            }}
            className="border-white/25 text-paper [color-scheme:dark] focus-visible:border-tint focus-visible:ring-tint/40"
          />
          {error ? (
            <p id={`${id}-error`} role="alert" className="booking-error">
              {error}
            </p>
          ) : null}
        </div>

        <div className="booking-full">
          <Label htmlFor={`${id}-event`}>Type of function</Label>
          <select
            id={`${id}-event`}
            name="event"
            value={event}
            onChange={(change) => setEvent(change.target.value)}
            className="h-11 w-full rounded-[2px] border border-white/25 bg-transparent px-3 text-sm text-paper outline-none transition-colors focus-visible:border-tint focus-visible:ring-2 focus-visible:ring-tint/40 [color-scheme:dark]"
          >
            {functions.map((option) => (
              <option key={option} value={option} className="bg-ink text-paper">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" variant="onDark" className="booking-submit">
        Send on WhatsApp
        <ArrowUpRight strokeWidth={1.5} />
      </Button>
      <p className="booking-note">Opens WhatsApp with your details. Nothing is stored here.</p>
    </form>
  )
}
