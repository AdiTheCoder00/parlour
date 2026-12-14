import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { INSTAGRAM, work } from '@/data'

export function Work() {
  return (
    <section className="section" id="gallery">
      <div className="section-head">
        <div>
          <Badge variant="plain" size="sm" className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            04 — Work
          </Badge>
          <h2>
            Bridal, party
            <br />
            <em>and mehandi.</em>
          </h2>
        </div>
        <p className="section-aside">
          New looks go up on the Instagram profile most weeks — reels, bridal pictures and mehandi
          designs. That is the best place to see current work.
        </p>
      </div>

      <div className="gallery-grid">
        {work.map((item) => {
          const picture = (
            <img
              src={item.src}
              alt={item.alt}
              width={800}
              height={1000}
              loading="lazy"
            />
          )
          return (
            <figure className="shot" key={item.src}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {picture}
                </a>
              ) : (
                picture
              )}
              <figcaption>
                <span>{item.tag}</span>
                {item.title}
              </figcaption>
            </figure>
          )
        })}
      </div>

      <Button asChild variant="outline">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          See more on Instagram
          <ArrowUpRight strokeWidth={1.5} />
        </a>
      </Button>
    </section>
  )
}
