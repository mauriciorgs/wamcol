import { getContactSubmissions } from "@/lib/data"
import { ContactsManagerClient } from "@/components/admin/contacts-manager-client"

export default async function ContactsAdminPage() {
  const submissions = await getContactSubmissions()
  return <ContactsManagerClient submissions={submissions} />
}
