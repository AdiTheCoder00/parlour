import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { bridalTicks, PHONE_TEL } from '@/data'

export function Bridal() {
  return (
    <section className="bridal" id="bridal">
      <figure className="bridal-media">
        <a
          href="https://www.instagram.com/reel/Dg1SUtBgFLq/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/images/bridal.jpg"
            alt="Bride in a maroon and gold lehenga with a red dupatta and gold jewellery"
            width={361}
            height={640}
            loading="lazy"
          />
        </a>
        <figcaption className="photo-note">Ready, before the pheras</figcaption>
      </figure>

      <div className="bridal-copy">
        <Badge variant="plain" size="sm" className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          03 — For the bride
        </Badge>
        <h2>
          A look that holds
          <br />
          <em>from haldi to vidaai.</em>
        </h2>
        <p>
          Kamesh Sharma is a professional makeup artist and hairstylist. A bridal booking starts
          with a trial, where we set the base shade, the eye look and the hairstyle. The wedding
          morning is calm and on time.
        </p>
        <ul className="ticks">
          {bridalTicks.map((tick) => (
            <li key={tick}>{tick}</li>
          ))}
        </ul>
        <div className="bridal-actions">
          <Button asChild>
            <a href={PHONE_TEL}>
              Book a bridal date
              <ArrowUpRight strokeWidth={1.5} />
            </a>
          </Button>
          <p className="bridal-note">
            2027 dates are open now. Earlier dates may still be free — ask.
          </p>
        </div>
      </div>

      <figure className="award-note">
        <img
          src="/images/awards.jpg"
          alt="Kamesh Sharma in a white shirt on a stage, with part of an award shield in the frame"
          width={320}
          height={320}
          loading="lazy"
        />
        <figcaption>
          <strong>Kamesh Sharma</strong>
          <span>On stage, August 2024</span>
        </figcaption>
      </figure>
    </section>
  )
}
