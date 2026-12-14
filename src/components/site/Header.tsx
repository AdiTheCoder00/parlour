import { Menu, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { navLinks, PHONE_LABEL, PHONE_TEL } from '@/data'

function Brand({ as = 'div' }: { as?: 'div' | 'a' }) {
  const inner = (
    <>
      <span className="brand-mark" aria-hidden="true">
        C
      </span>
      <span className="brand-name">
        Classic Beauty Salon
        <small>Makeup &amp; Hair</small>
      </span>
    </>
  )
  return as === 'a' ? (
    <a className="brand" href="#top" aria-label="Classic Beauty Salon — home">
      {inner}
    </a>
  ) : (
    <div className="brand">{inner}</div>
  )
}

export function Header() {
  return (
    <>
      <div className="topbar">
        <p>Khajni, Gorakhpur</p>
        <Badge variant="plain" size="sm" className="hidden text-[#c9a9b6] sm:inline-flex">
          2027 bridal dates are open
        </Badge>
        <a href={PHONE_TEL}>Call {PHONE_LABEL}</a>
      </div>

      <header className="header">
        <Brand as="a" />

        <nav className="nav" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Button asChild variant="outline" size="sm">
            <a href={PHONE_TEL}>Book a date</a>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="quiet"
              size="icon"
              className="hidden max-[760px]:inline-flex"
              aria-label="Open menu"
            >
              <Menu strokeWidth={1.5} />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Brand />
            <nav className="mt-2 flex flex-col" aria-label="Main menu">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <a
                    href={link.href}
                    className="border-b border-line py-3.5 text-[0.95rem] text-ink transition-colors hover:text-rose"
                  >
                    {link.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2.5">
              <Button asChild>
                <a href={PHONE_TEL}>
                  <Phone strokeWidth={1.5} />
                  Call {PHONE_LABEL}
                </a>
              </Button>
              <SheetClose asChild>
                <Button asChild variant="quiet">
                  <a href="#visit">Book a date</a>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </header>
    </>
  )
}
