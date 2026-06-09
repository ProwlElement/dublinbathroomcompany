import type { NavLink, Stat, TrustItem } from '~/types'

export const site = {
  name: 'Dublin Bathroom Company',
  shortName: 'DBC',
  tagline: 'Beautiful Bathrooms. Designed for Everyday Living.',
  positioning: 'Premium bathrooms at sensible prices.',
  phone: '01 524 0913',
  phoneHref: 'tel:+35315240913',
  mobile: '087 432 9981',
  mobileHref: 'tel:+353874329981',
  email: 'hello@dublinbathroomcompany.ie',
  emailHref: 'mailto:hello@dublinbathroomcompany.ie',
  address: {
    line1: 'Unit 4, Sandyford Business Park',
    line2: 'Sandyford',
    city: 'Dublin 18',
    region: 'County Dublin',
    postalCode: 'D18 X2K7',
    country: 'Ireland',
  },
  hours: 'Mon–Fri 8:00–18:00 · Sat 9:00–14:00',
  social: {
    instagram: 'https://www.instagram.com/dublinbathroomcompany',
    facebook: 'https://www.facebook.com/dublinbathroomcompany',
    pinterest: 'https://www.pinterest.com/dublinbathroomcompany',
  },
}

export const serviceAreas: string[] = [
  'Dublin City Centre',
  'Rathmines',
  'Ranelagh',
  'Sandyford',
  'Dún Laoghaire',
  'Blackrock',
  'Clontarf',
  'Malahide',
  'Swords',
  'Howth',
  'Terenure',
  'Dundrum',
  'Stillorgan',
  'Castleknock',
  'Lucan',
  'North & South County Dublin',
]

export const mainNav: NavLink[] = [
  { label: 'Renovations', to: '/bathroom-renovations' },
  { label: 'Walk-In Showers', to: '/walk-in-showers' },
  { label: 'Wet Rooms', to: '/wet-rooms' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
]

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Services',
    links: [
      { label: 'Bathroom Renovations', to: '/bathroom-renovations' },
      { label: 'Walk-In Showers', to: '/walk-in-showers' },
      { label: 'Wet Rooms', to: '/wet-rooms' },
      { label: 'Bathroom Tiling', to: '/bathroom-renovations' },
      { label: 'Plumbing & Installation', to: '/bathroom-renovations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Process', to: '/process' },
      { label: 'Project Gallery', to: '/gallery' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export const stats: Stat[] = [
  { value: '10+', label: 'Years experience' },
  { value: '450+', label: 'Bathrooms transformed' },
  { value: '4.9★', label: 'Average client rating' },
  { value: '100%', label: 'Fixed-price projects' },
]

export const trustItems: TrustItem[] = [
  { icon: 'calendar', label: '10+ Years Experience' },
  { icon: 'pin', label: 'Dublin Based' },
  { icon: 'shield', label: 'Fully Insured' },
  { icon: 'tag', label: 'Fixed Pricing' },
  { icon: 'tools', label: 'Professional Installation' },
]
