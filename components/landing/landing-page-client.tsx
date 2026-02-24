"use client"

import { Navbar } from "./navbar"
import { HeroSection } from "./hero-section"
import { AboutSection } from "./about-section"
import { ServicesSection } from "./services-section"
import { PricingSection } from "./pricing-section"
import { ProjectsSection } from "./projects-section"
import { TestimonialsSection } from "./testimonials-section"
import { ContactSection } from "./contact-section"
import { Footer } from "./footer"
import type { HeroContent, Service, EquipmentRental, Project, Testimonial, SiteConfig } from "@/lib/types"

interface LandingPageClientProps {
  hero: HeroContent
  services: Service[]
  equipment: EquipmentRental[]
  projects: Project[]
  testimonials: Testimonial[]
  siteConfig: SiteConfig
}

export function LandingPageClient({
  hero,
  services,
  equipment,
  projects,
  testimonials,
  siteConfig,
}: LandingPageClientProps) {
  return (
    <main>
      <Navbar />
      <HeroSection hero={hero} />
      <AboutSection config={siteConfig} />
      <ServicesSection services={services} />
      <PricingSection equipment={equipment} />
      <ProjectsSection projects={projects} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection config={siteConfig} />
      <Footer config={siteConfig} />
    </main>
  )
}
