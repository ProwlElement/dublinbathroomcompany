export interface NavLink {
  label: string
  to: string
}

export interface Stat {
  value: string
  label: string
}

export interface TrustItem {
  icon: string
  label: string
}

export interface Service {
  slug: string
  title: string
  excerpt: string
  description: string
  icon: string
  image: string
  imageAlt: string
  features: string[]
  to: string
}

export interface WhyCard {
  icon: string
  title: string
  description: string
}

export interface ProcessStep {
  step: string
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  name: string
  location: string
  project: string
  rating: number
  quote: string
}

export interface Faq {
  question: string
  answer: string
}

export interface Project {
  title: string
  slug: string
  category: string
  location: string
  overview: string
  designGoals: string
  materials: string[]
  duration: string
  image: string
  beforeImage: string
  afterImage: string
  featured: boolean
  order: number
}
