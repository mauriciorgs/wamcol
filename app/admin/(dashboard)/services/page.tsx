import { getServices, getEquipment } from "@/lib/data"
import { ServicesManagerClient } from "@/components/admin/services-manager-client"

export default async function AdminServicesPage() {
  const [services, equipment] = await Promise.all([getServices(), getEquipment()])
  return <ServicesManagerClient services={services} equipment={equipment} />
}
