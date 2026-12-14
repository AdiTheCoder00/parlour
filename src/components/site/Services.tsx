import { Badge } from '@/components/ui/badge'
import { PHONE_TEL, services } from '@/data'

export function Services() {
  return (
    <section className="section" id="services">
      <div className="section-head">
        <div>
          <Badge variant="plain" size="sm" className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            02 — Services
          </Badge>
          <h2>
            Everything for
            <br />
            <em>the big day.</em>
          </h2>
        </div>
        <p className="section-aside">
          The profile highlights show the four main kinds of work: hair cutting, bridal makeup,
          hairstyles, make-up work, mehandi and tattoo art. Call or message to check dates and
          prices.
        </p>
      </div>

      <div className="ledger">
        {services.map((service) => (
          <article className="row" key={service.no}>
            <span className="idx">{service.no}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <a className="row-link" href={PHONE_TEL}>
              {service.linkText} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <p className="footnote">
        Prices depend on the look, the number of people and the date. Please get in touch for a
        clear quote before you book.
      </p>
    </section>
  )
}
