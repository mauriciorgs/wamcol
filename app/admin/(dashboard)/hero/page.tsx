import { getHeroContent } from "@/lib/data"
import { HeroEditorClient } from "@/components/admin/hero-editor-client"

export default async function AdminHeroPage() {
  const hero = await getHeroContent()
  return <HeroEditorClient hero={hero} />
}
