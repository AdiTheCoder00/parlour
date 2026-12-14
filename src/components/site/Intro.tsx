import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { INSTAGRAM } from '@/data'

const marqueeItems = [
  'Bridal makeup',
  'Engagement',
  'Reception',
  'Hair cutting',
  'Hairstyles',
  'Mehandi art',
  'Tattoo art',
]

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((run) => (
          <span key={run} className="flex items-center gap-[26px]">
            {marqueeItems.map((item) => (
              <span key={`${run}-${item}`} className="flex items-center gap-[26px]">
                <span>{item}</span>
                <i>·</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <section className="intro" aria-label="About the studio">
      <Badge variant="plain" size="sm" className="intro-index">
        01 — Studio
      </Badge>
      <div className="intro-copy">
        <p>
          Makeup should look like you, <em>on your best day.</em> Every booking starts with a
          conversation about your outfit, your event and the look you have in mind.
        </p>
        <Separator className="mt-6" />
        <div className="intro-foot">
          <p className="intro-by">Kamesh Sharma · Pro makeup artist &amp; hairstylist</p>
          <a
            className="link-arrow"
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            See the work <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  )
}
