export interface HeroContent {
  title: { es: string; en: string }
  subtitle: { es: string; en: string }
  ctaPrimary: { es: string; en: string }
  ctaSecondary: { es: string; en: string }
  backgroundImage: string
  stats: {
    years: number
    projects: number
    equipment: number
    clients: number
  }
}

export interface Service {
  id: string
  title: { es: string; en: string }
  description: { es: string; en: string }
  icon: string
  featured: boolean
}

export interface EquipmentRental {
  id: string
  name: { es: string; en: string }
  category: string
  image: string
  specs: { es: string; en: string }
  rates: {
    hourly: number
    daily: number
    monthly: number
  }
  available: boolean
}

export interface Project {
  id: string
  title: { es: string; en: string }
  description: { es: string; en: string }
  category: string
  image: string
  location: string
  year: number
  featured: boolean
}

export interface Testimonial {
  id: string
  clientName: string
  company: string
  role: string
  quote: { es: string; en: string }
  rating: number
  featured: boolean
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  phone: string
  company: string
  serviceInterest: string
  message: string
  createdAt: string
  read: boolean
}

export interface SiteConfig {
  companyName: string
  mission: { es: string; en: string }
  vision: { es: string; en: string }
  values: { es: string; en: string }[]
  address: string
  phone: string
  email: string
  socialLinks: {
    facebook?: string
    instagram?: string
    linkedin?: string
    whatsapp?: string
  }
}

export type Locale = "es" | "en"
