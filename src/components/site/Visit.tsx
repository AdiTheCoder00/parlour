import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { INSTAGRAM, PHONE_LABEL, PHONE_TEL } from '@/data'
import { BookingForm } from './BookingForm'

export function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="visit-copy">
        <Badge variant="onDark" size="sm" className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          05 — Book a visit
        </Badge>
        <h2>
          Tell us the date.
          <br />
          <em>We will keep it.</em>
        </h2>
        <p>
          Call us, or send a message with your event date, the number of people and the look you
          want. We will share the price and a time slot.
        </p>
        <div className="visit-actions">
          <Button asChild variant="onDark">
            <a href={PHONE_TEL}>Call {PHONE_LABEL}</a>
          </Button>
          <Button asChild variant="darkOutline">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              Instagram DM
            </a>
          </Button>
        </div>

        <div className="booking">
          <p className="booking-head">Or send your date on WhatsApp</p>
          <BookingForm />
        </div>
      </div>

      <div className="visit-facts">
        <div className="fact">
          <h3>Where</h3>
          <p>
            Khajni, Gorakhpur
            <br />
            Uttar Pradesh
          </p>
          <p className="fact-note">Message us for the exact location.</p>
        </div>
        <div className="fact">
          <h3>Call</h3>
          <p>
            <a href={PHONE_TEL}>+91 {PHONE_LABEL}</a>
          </p>
          <p className="fact-note">If we miss your call, send a message.</p>
        </div>
        <div className="fact">
          <h3>Instagram</h3>
          <p>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              @classic_beauty_salon4
            </a>
          </p>
          <p className="fact-note">DM for booking and enquiries.</p>
        </div>
        <div className="fact">
          <h3>Good to know</h3>
          <p>Bridal dates are often booked weeks in advance. Please confirm your date early.</p>
        </div>
      </div>
    </section>
  )
}
