import { getProjects } from "@/lib/data"
import { ProjectsManagerClient } from "@/components/admin/projects-manager-client"

export default async function ProjectsAdminPage() {
  const projects = await getProjects()
  return <ProjectsManagerClient projects={projects} />
}
