import { getServices, getEquipment, getProjects, getTestimonials, getContactSubmissions } from "@/lib/data"
import { AdminDashboardClient } from "@/components/admin/dashboard-client"

export default async function AdminDashboardPage() {
  const [services, equipment, projects, testimonials, contacts] = await Promise.all([
    getServices(),
    getEquipment(),
    getProjects(),
    getTestimonials(),
    getContactSubmissions(),
  ])

  const unreadContacts = contacts.filter((c) => !c.read).length

  return (
    <AdminDashboardClient
      stats={{
        services: services.length,
        equipment: equipment.length,
        projects: projects.length,
        testimonials: testimonials.length,
        contacts: contacts.length,
        unreadContacts,
      }}
      recentContacts={contacts.slice(-5).reverse()}
    />
  )
}
