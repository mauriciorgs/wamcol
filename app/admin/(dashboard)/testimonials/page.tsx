import { getTestimonials } from "@/lib/data"
import { TestimonialsManagerClient } from "@/components/admin/testimonials-manager-client"

export default async function TestimonialsAdminPage() {
  const testimonials = await getTestimonials()
  return <TestimonialsManagerClient testimonials={testimonials} />
}
