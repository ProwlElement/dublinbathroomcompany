import type { Service, WhyCard } from '~/types'

export const services: Service[] = [
  {
    slug: 'bathroom-renovations',
    title: 'Bathroom Renovations',
    excerpt: 'Complete, project-managed renovations from first sketch to final clean.',
    description:
      'A full bathroom transformation handled by one team — design, supply, strip-out, plumbing, tiling and finishing. One point of contact, one fixed price, no surprises.',
    icon: 'sparkles',
    image: 'photo-1584622650111-993a426fbf0a',
    imageAlt: 'Modern renovated family bathroom with warm neutral tiling',
    features: ['Full design & 3D visuals', 'Strip-out & disposal', 'All trades managed', 'Fixed written quote'],
    to: '/bathroom-renovations',
  },
  {
    slug: 'walk-in-showers',
    title: 'Walk-In Showers',
    excerpt: 'Frameless, low-threshold showers that feel open, modern and effortless.',
    description:
      'Sleek walk-in showers with frameless glass, large-format tiling and thermostatic brassware. Designed to open up your space and make daily life easier.',
    icon: 'shower',
    image: 'photo-1620626011761-996317b8d101',
    imageAlt: 'Frameless walk-in shower with large format stone tiles',
    features: ['Frameless glass panels', 'Low or level access', 'Thermostatic showers', 'Easy-clean surfaces'],
    to: '/walk-in-showers',
  },
  {
    slug: 'wet-rooms',
    title: 'Wet Rooms',
    excerpt: 'Fully tanked, waterproof wet rooms built for modern, accessible living.',
    description:
      'Professionally waterproofed (tanked) wet rooms with proper falls, concealed drainage and premium finishes — ideal for compact spaces and future-proof accessibility.',
    icon: 'droplet',
    image: 'photo-1604709177225-055f99402ea3',
    imageAlt: 'Contemporary wet room with concealed drainage and stone-effect tiles',
    features: ['Certified tanking', 'Level-access drainage', 'Underfloor heating ready', 'Accessibility options'],
    to: '/wet-rooms',
  },
  {
    slug: 'bathroom-tiling',
    title: 'Bathroom Tiling',
    excerpt: 'Precision tiling — herringbone, large-format, micro-cement and natural stone.',
    description:
      'Expert tiling that lifts the whole room. From crisp metro and herringbone feature walls to seamless large-format porcelain, finished with neat grout lines every time.',
    icon: 'grid',
    image: 'photo-1616137466211-f939a420be84',
    imageAlt: 'Herringbone tiled bathroom feature wall',
    features: ['Large-format porcelain', 'Herringbone & feature walls', 'Natural stone & marble-effect', 'Mosaic detailing'],
    to: '/bathroom-renovations',
  },
  {
    slug: 'plumbing-installation',
    title: 'Plumbing & Installation',
    excerpt: 'RGI-conscious, fully compliant plumbing and first-fix to finish installation.',
    description:
      'Reliable first-fix and second-fix plumbing, new sanitaryware, concealed cisterns, showers and heating connections — installed cleanly and tested before handover.',
    icon: 'wrench',
    image: 'photo-1556909212-d5b604d0c90d',
    imageAlt: 'Plumber installing modern bathroom fixtures',
    features: ['First & second fix', 'Concealed cisterns', 'Shower & heating connect', 'Fully tested & certified'],
    to: '/bathroom-renovations',
  },
  {
    slug: 'small-bathroom-transformations',
    title: 'Small Bathroom Transformations',
    excerpt: 'Clever layouts and space-saving fittings that make small rooms feel big.',
    description:
      'Compact ensuites and small family bathrooms reimagined with smart storage, wall-hung sanitaryware and light, reflective finishes that make every square metre count.',
    icon: 'expand',
    image: 'photo-1595428774223-ef52624120d2',
    imageAlt: 'Compact stylish ensuite with wall-hung vanity',
    features: ['Space-planning expertise', 'Wall-hung sanitaryware', 'Smart storage', 'Light, airy finishes'],
    to: '/gallery',
  },
]

export const whyChooseUs: WhyCard[] = [
  {
    icon: 'tag',
    title: 'Transparent Pricing',
    description:
      'A detailed, fixed written quote before we start — itemised so you know exactly where every euro goes. No vague estimates, no creeping costs.',
  },
  {
    icon: 'pencil',
    title: 'Design-Led Approach',
    description:
      'Every project starts with proper design and 3D visuals, so you can see your new bathroom before a single tile is laid.',
  },
  {
    icon: 'sparkles',
    title: 'Clean, Professional Workmanship',
    description:
      'Dust sheets down, tidy at the end of every day and a spotless handover. We treat your home the way we’d treat our own.',
  },
  {
    icon: 'clipboard',
    title: 'Project Management Included',
    description:
      'One dedicated contact coordinates every trade and keeps you updated, so you’re never left chasing or wondering what happens next.',
  },
  {
    icon: 'pin',
    title: 'Local Dublin Team',
    description:
      'A settled, fully insured Dublin team — not subcontracted strangers. We’re local, accountable and here long after the job is done.',
  },
]
