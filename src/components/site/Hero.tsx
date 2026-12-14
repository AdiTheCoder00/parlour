import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { facts, INSTAGRAM, PHONE_TEL } from '@/data'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <Badge className="mb-6 gap-2.5 border-line bg-surface py-1.5 pl-2.5 pr-3.5">
          <span className="dot-pulse" aria-hidden="true" />
          2027 bridal bookings are open
        </Badge>

        <h1>
          Your day,
          <br />
          <em>your glow.</em>
        </h1>

        <p className="hero-text">
          Bridal, engagement and reception makeup, hair cutting and hairstyles, mehandi and tattoo
          art — at Classic Beauty Salon in Khajni, Gorakhpur. Run by makeup artist and hairstylist
          Kamesh Sharma.
        </p>

        <div className="hero-actions">
          <Button asChild className="btn-full">
            <a href={PHONE_TEL}>
              Call to book
              <ArrowUpRight strokeWidth={1.5} />
            </a>
          </Button>
          <Button asChild variant="quiet" className="btn-full">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              Message on Instagram
              <ArrowUpRight strokeWidth={1.5} />
            </a>
          </Button>
        </div>

        <dl className="hero-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="hero-media">
        <a
          href="https://www.instagram.com/reel/DXsuld9iMNw/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/images/hero.jpg"
            alt="Bride with a gold maang tikka, shimmery eye makeup and a deep maroon lip"
            width={361}
            height={640}
            fetchPriority="high"
          />
        </a>
        <figcaption className="media-tag">
          <span>Bridal season</span>
          <strong>Dates fill early</strong>
        </figcaption>
        <span className="rail" aria-hidden="true">
          Khajni · Gorakhpur · Uttar Pradesh
        </span>
      </figure>
    </section>
  )
}
