import type { Locale } from "./types"

const translations: Record<string, Record<Locale, string>> = {
  // Navbar
  "nav.home": { es: "Inicio", en: "Home" },
  "nav.about": { es: "Nosotros", en: "About Us" },
  "nav.services": { es: "Servicios", en: "Services" },
  "nav.equipment": { es: "Equipos y Precios", en: "Equipment & Pricing" },
  "nav.projects": { es: "Proyectos", en: "Projects" },
  "nav.testimonials": { es: "Testimonios", en: "Testimonials" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.quote": { es: "Cotizar Ahora", en: "Get a Quote" },

  // Hero
  "hero.badge": { es: "Lider en Ingenieria Civil y Maquinaria Pesada", en: "Leader in Civil Engineering & Heavy Machinery" },

  // About
  "about.title": { es: "Sobre Nosotros", en: "About Us" },
  "about.missionLabel": { es: "Nuestra Mision", en: "Our Mission" },
  "about.visionLabel": { es: "Nuestra Vision", en: "Our Vision" },
  "about.valuesLabel": { es: "Nuestros Valores", en: "Our Values" },
  "about.experience": { es: "Anos de Experiencia", en: "Years of Experience" },
  "about.certifications": { es: "Certificaciones", en: "Certifications" },
  "about.team": { es: "Profesionales", en: "Professionals" },

  // Services
  "services.title": { es: "Nuestros Servicios", en: "Our Services" },
  "services.subtitle": {
    es: "Soluciones integrales en ingenieria civil y construccion",
    en: "Comprehensive solutions in civil engineering and construction",
  },
  "services.learnMore": { es: "Saber Mas", en: "Learn More" },
  "services.machineryBanner": {
    es: "Nuestro principal servicio: Alquiler de Maquinaria Pesada",
    en: "Our main service: Heavy Machinery Rental",
  },

  // Pricing / Equipment
  "pricing.title": { es: "Alquiler de Equipos y Maquinaria", en: "Equipment & Machinery Rental" },
  "pricing.subtitle": {
    es: "Flota moderna y bien mantenida disponible para sus proyectos",
    en: "Modern, well-maintained fleet available for your projects",
  },
  "pricing.hourly": { es: "Hora", en: "Hour" },
  "pricing.daily": { es: "Dia", en: "Day" },
  "pricing.monthly": { es: "Mes", en: "Month" },
  "pricing.requestRental": { es: "Solicitar Alquiler", en: "Request Rental" },
  "pricing.available": { es: "Disponible", en: "Available" },
  "pricing.unavailable": { es: "No Disponible", en: "Unavailable" },
  "pricing.allEquipment": { es: "Todos", en: "All" },

  // Projects
  "projects.title": { es: "Nuestros Proyectos", en: "Our Projects" },
  "projects.subtitle": {
    es: "Obras ejecutadas con los mas altos estandares de calidad",
    en: "Projects executed with the highest quality standards",
  },
  "projects.all": { es: "Todos", en: "All" },
  "projects.viewProject": { es: "Ver Proyecto", en: "View Project" },

  // Testimonials
  "testimonials.title": { es: "Lo Que Dicen Nuestros Clientes", en: "What Our Clients Say" },
  "testimonials.subtitle": {
    es: "La satisfaccion de nuestros clientes es nuestra mejor carta de presentacion",
    en: "Our clients satisfaction is our best introduction",
  },

  // Contact
  "contact.title": { es: "Contactenos", en: "Contact Us" },
  "contact.subtitle": {
    es: "Estamos listos para atender sus necesidades en ingenieria civil",
    en: "We are ready to assist with your civil engineering needs",
  },
  "contact.name": { es: "Nombre Completo", en: "Full Name" },
  "contact.email": { es: "Correo Electronico", en: "Email Address" },
  "contact.phone": { es: "Telefono", en: "Phone" },
  "contact.company": { es: "Empresa", en: "Company" },
  "contact.service": { es: "Servicio de Interes", en: "Service of Interest" },
  "contact.message": { es: "Mensaje", en: "Message" },
  "contact.send": { es: "Enviar Mensaje", en: "Send Message" },
  "contact.sending": { es: "Enviando...", en: "Sending..." },
  "contact.success": { es: "Mensaje enviado exitosamente", en: "Message sent successfully" },
  "contact.error": { es: "Error al enviar el mensaje", en: "Error sending message" },
  "contact.address": { es: "Direccion", en: "Address" },
  "contact.phoneLabel": { es: "Telefono", en: "Phone" },
  "contact.emailLabel": { es: "Correo", en: "Email" },
  "contact.selectService": { es: "Seleccione un servicio", en: "Select a service" },

  // Footer
  "footer.rights": { es: "Todos los derechos reservados", en: "All rights reserved" },
  "footer.quickLinks": { es: "Enlaces Rapidos", en: "Quick Links" },
  "footer.services": { es: "Servicios", en: "Services" },
  "footer.contact": { es: "Contacto", en: "Contact" },
  "footer.description": {
    es: "Empresa especializada en ingenieria civil, mantenimiento de infraestructura vial y alquiler de maquinaria pesada.",
    en: "Company specialized in civil engineering, road infrastructure maintenance and heavy machinery rental.",
  },

  // Common
  "common.currency": { es: "COP", en: "COP" },
}

export function t(key: string, locale: Locale): string {
  return translations[key]?.[locale] ?? key
}

export function getLocalized(obj: { es: string; en: string } | undefined, locale: Locale): string {
  if (!obj) return ""
  return obj[locale] ?? obj.es
}
