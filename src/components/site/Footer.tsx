import { Separator } from '@/components/ui/separator'
import { INSTAGRAM, PHONE_LABEL, PHONE_TEL } from '@/data'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="brand" href="#top" aria-label="Classic Beauty Salon — back to top">
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          <span className="brand-name">
            Classic Beauty Salon
            <small>Makeup &amp; Hair</small>
          </span>
        </a>
        <p className="footer-line">
          Bridal makeup, hairstyles, mehandi and tattoo art in Khajni, Gorakhpur.
        </p>
      </div>

      <a className="footer-handle" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
        @classic_beauty_salon4
      </a>

      <div className="footer-links">
        <a href={PHONE_TEL}>{PHONE_LABEL}</a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
      </div>

      <Separator className="mt-6" />
      <p className="footer-legal">© {new Date().getFullYear()} Classic Beauty Salon · Kamesh Sharma</p>
    </footer>
  )
}
