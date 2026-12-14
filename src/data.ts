export const PHONE = '+919936415695'
export const PHONE_LABEL = '99364 15695'
export const PHONE_TEL = `tel:${PHONE}`
export const INSTAGRAM = 'https://www.instagram.com/classic_beauty_salon4/'
export const WHATSAPP = `https://wa.me/919936415695?text=${encodeURIComponent(
  'Hello Classic Beauty Salon, I would like to book a date. My event date is: ',
)}`

export const functions = [
  'Bridal makeup',
  'Engagement',
  'Reception',
  'Party or family function',
  'Hair or mehandi only',
  'Not sure yet',
]

export const facts = [
  { value: '6', label: 'services to choose from' },
  { value: '10', label: 'highlights on the profile' },
  { value: 'Khajni', label: 'Gorakhpur, U.P.' },
]

export const services = [
  {
    no: '01',
    title: 'Bridal makeup',
    text: 'HD-style base, eyes and draping, planned around your lehenga or saree. Hairstyling for the ceremony is included.',
    linkText: 'Check a date',
  },
  {
    no: '02',
    title: 'Engagement & reception',
    text: 'Party looks for the ring ceremony, sangeet and reception. Soft and natural, or bold and festive — your choice.',
    linkText: 'Book a slot',
  },
  {
    no: '03',
    title: 'Hair cutting',
    text: 'Layers, fringes and trims, cut to suit your face and the way you wear your hair each day.',
    linkText: 'Ask for a time',
  },
  {
    no: '04',
    title: 'Hairstyles',
    text: 'Blow-dry, curls, bridal buns and braids, set to hold through a long function.',
    linkText: 'Ask for a time',
  },
  {
    no: '05',
    title: 'Mehandi art',
    text: 'Bridal, Arabic and simple designs for the bride, family and guests.',
    linkText: 'Check a date',
  },
  {
    no: '06',
    title: 'Tattoo art',
    text: 'Small, neat designs, done with clean tools and care.',
    linkText: 'Ask about designs',
  },
]

export const bridalTicks = [
  'Trial before the wedding, on request',
  'Long-wear products for Indian weather',
  'Hairstyling, dupatta and jewellery setting',
  'Makeup for mother, sisters and friends',
]

export type WorkItem = {
  src: string
  alt: string
  tag: string
  title: string
  href?: string
}

export const work: WorkItem[] = [
  {
    src: '/images/gallery-1.jpg',
    alt: 'Bride in a lilac lehenga with soft pink makeup and long lashes',
    tag: 'Bridal',
    title: 'Lilac and soft pink',
    href: 'https://www.instagram.com/reel/DSHmLGnk8xY/',
  },
  {
    src: '/images/gallery-2.jpg',
    alt: "Makeup artist applying base to a client's cheek with a sponge",
    tag: 'In the chair',
    title: 'Base, step by step',
    href: 'https://www.instagram.com/reel/Dg5O1W_zZvQ/',
  },
  {
    src: '/images/gallery-3.jpg',
    alt: 'Bride in a red lehenga standing with a woman in a pink saree',
    tag: 'Wedding day',
    title: 'Before the pheras',
    href: 'https://www.instagram.com/reel/Dg4NW5-TQVH/',
  },
  {
    src: '/images/gallery-4.jpg',
    alt: "Bride's hands with mehandi, red chooda bangles and gold kaleere",
    tag: 'Bridal',
    title: 'Chooda and kaleere',
    href: 'https://www.instagram.com/reel/DgrpiG6ycHC/',
  },
  {
    src: '/images/gallery-5.jpg',
    alt: 'Bride covering her face with both hands, showing mehandi on the palms, red chooda bangles and gold kaleere',
    tag: 'Mehandi',
    title: 'Henna on the palms',
    href: 'https://www.instagram.com/reel/Dg4GZyaTu1J/',
  },
]

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#bridal', label: 'Bridal' },
  { href: '#gallery', label: 'Work' },
  { href: '#visit', label: 'Visit' },
]
