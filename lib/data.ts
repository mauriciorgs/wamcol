import { promises as fs } from "fs"
import path from "path"
import type {
  HeroContent,
  Service,
  EquipmentRental,
  Project,
  Testimonial,
  ContactSubmission,
  SiteConfig,
} from "./types"

const dataDir = path.join(process.cwd(), "data")

async function readJSON<T>(filename: string): Promise<T> {
  const filePath = path.join(dataDir, filename)
  const raw = await fs.readFile(filePath, "utf-8")
  return JSON.parse(raw)
}

async function writeJSON<T>(filename: string, data: T): Promise<void> {
  const filePath = path.join(dataDir, filename)
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8")
}

// Hero
export async function getHeroContent(): Promise<HeroContent> {
  return readJSON<HeroContent>("hero.json")
}

export async function updateHeroContent(data: HeroContent): Promise<void> {
  await writeJSON("hero.json", data)
}

// Services
export async function getServices(): Promise<Service[]> {
  return readJSON<Service[]>("services.json")
}

export async function createService(service: Service): Promise<void> {
  const services = await getServices()
  services.push(service)
  await writeJSON("services.json", services)
}

export async function updateService(service: Service): Promise<void> {
  const services = await getServices()
  const index = services.findIndex((s) => s.id === service.id)
  if (index !== -1) {
    services[index] = service
    await writeJSON("services.json", services)
  }
}

export async function deleteService(id: string): Promise<void> {
  const services = await getServices()
  await writeJSON("services.json", services.filter((s) => s.id !== id))
}

// Equipment
export async function getEquipment(): Promise<EquipmentRental[]> {
  return readJSON<EquipmentRental[]>("equipment.json")
}

export async function createEquipment(item: EquipmentRental): Promise<void> {
  const equipment = await getEquipment()
  equipment.push(item)
  await writeJSON("equipment.json", equipment)
}

export async function updateEquipment(item: EquipmentRental): Promise<void> {
  const equipment = await getEquipment()
  const index = equipment.findIndex((e) => e.id === item.id)
  if (index !== -1) {
    equipment[index] = item
    await writeJSON("equipment.json", equipment)
  }
}

export async function deleteEquipment(id: string): Promise<void> {
  const equipment = await getEquipment()
  await writeJSON("equipment.json", equipment.filter((e) => e.id !== id))
}

// Projects
export async function getProjects(): Promise<Project[]> {
  return readJSON<Project[]>("projects.json")
}

export async function createProject(project: Project): Promise<void> {
  const projects = await getProjects()
  projects.push(project)
  await writeJSON("projects.json", projects)
}

export async function updateProject(project: Project): Promise<void> {
  const projects = await getProjects()
  const index = projects.findIndex((p) => p.id === project.id)
  if (index !== -1) {
    projects[index] = project
    await writeJSON("projects.json", projects)
  }
}

export async function deleteProject(id: string): Promise<void> {
  const projects = await getProjects()
  await writeJSON("projects.json", projects.filter((p) => p.id !== id))
}

// Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  return readJSON<Testimonial[]>("testimonials.json")
}

export async function createTestimonial(testimonial: Testimonial): Promise<void> {
  const testimonials = await getTestimonials()
  testimonials.push(testimonial)
  await writeJSON("testimonials.json", testimonials)
}

export async function updateTestimonial(testimonial: Testimonial): Promise<void> {
  const testimonials = await getTestimonials()
  const index = testimonials.findIndex((t) => t.id === testimonial.id)
  if (index !== -1) {
    testimonials[index] = testimonial
    await writeJSON("testimonials.json", testimonials)
  }
}

export async function deleteTestimonial(id: string): Promise<void> {
  const testimonials = await getTestimonials()
  await writeJSON("testimonials.json", testimonials.filter((t) => t.id !== id))
}

// Contact Submissions
export async function getContactSubmissions(): Promise<ContactSubmission[]> {
  return readJSON<ContactSubmission[]>("contact-submissions.json")
}

export async function createContactSubmission(submission: ContactSubmission): Promise<void> {
  const submissions = await getContactSubmissions()
  submissions.push(submission)
  await writeJSON("contact-submissions.json", submissions)
}

export async function markContactAsRead(id: string): Promise<void> {
  const submissions = await getContactSubmissions()
  const index = submissions.findIndex((s) => s.id === id)
  if (index !== -1) {
    submissions[index].read = true
    await writeJSON("contact-submissions.json", submissions)
  }
}

export async function deleteContactSubmission(id: string): Promise<void> {
  const submissions = await getContactSubmissions()
  await writeJSON("contact-submissions.json", submissions.filter((s) => s.id !== id))
}

// Site Config
export async function getSiteConfig(): Promise<SiteConfig> {
  return readJSON<SiteConfig>("site-config.json")
}

export async function updateSiteConfig(config: SiteConfig): Promise<void> {
  await writeJSON("site-config.json", config)
}
