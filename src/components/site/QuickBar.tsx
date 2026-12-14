import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PHONE_LABEL, PHONE_TEL, WHATSAPP } from '@/data'
import { WhatsAppIcon } from './icons'

/** Sticks to the bottom of the screen on phones only. */
export function QuickBar() {
  return (
    <nav className="quickbar" aria-label="Quick contact">
      <Button asChild className="w-full">
        <a href={PHONE_TEL}>
          <Phone strokeWidth={1.6} />
          Call {PHONE_LABEL}
        </a>
      </Button>
      <Button asChild variant="quiet" className="w-full bg-paper">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="size-[17px] text-[#1f8a4c]" />
          WhatsApp
        </a>
      </Button>
    </nav>
  )
}
