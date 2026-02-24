import { getHeroContent, getServices, getEquipment, getProjects, getTestimonials, getSiteConfig } from "@/lib/data"
import { LandingPageClient } from "@/components/landing/landing-page-client"

export default async function HomePage() {
  const [hero, services, equipment, projects, testimonials, siteConfig] = await Promise.all([
    getHeroContent(),
    getServices(),
    getEquipment(),
    getProjects(),
    getTestimonials(),
    getSiteConfig(),
  ])

  return (
    <LandingPageClient
      hero={hero}
      services={services}
      equipment={equipment}
      projects={projects}
      testimonials={testimonials}
      siteConfig={siteConfig}
    />
  )
}
