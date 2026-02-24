"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Save, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { updateHeroAction } from "@/lib/actions"
import type { HeroContent } from "@/lib/types"

interface HeroEditorClientProps {
  hero: HeroContent
}

export function HeroEditorClient({ hero: initialHero }: HeroEditorClientProps) {
  const router = useRouter()
  const [hero, setHero] = useState<HeroContent>(initialHero)
  const [isPending, startTransition] = useTransition()
  const [saved, setSaved] = useState(false)

  function updateField(path: string, value: string | number) {
    setHero((prev) => {
      const updated = JSON.parse(JSON.stringify(prev))
      const keys = path.split(".")
      let obj = updated
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]]
      }
      obj[keys[keys.length - 1]] = value
      return updated
    })
  }

  function handleSave() {
    startTransition(async () => {
      await updateHeroAction(hero)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Hero Section</h1>
          <p className="mt-1 text-muted-foreground">Editar el contenido del hero principal</p>
        </div>
        <Button
          onClick={handleSave}
          disabled={isPending}
          className="gap-2 bg-wamcol-orange font-semibold text-white hover:bg-wamcol-orange-dark"
        >
          <Save className="h-4 w-4" />
          {isPending ? "Guardando..." : saved ? "Guardado" : "Guardar Cambios"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Title */}
        <Card>
          <CardHeader>
            <CardTitle>Titulo</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label>Espanol</Label>
              <Textarea
                value={hero.title.es}
                onChange={(e) => updateField("title.es", e.target.value)}
                rows={2}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>English</Label>
              <Textarea
                value={hero.title.en}
                onChange={(e) => updateField("title.en", e.target.value)}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Subtitle */}
        <Card>
          <CardHeader>
            <CardTitle>Subtitulo</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label>Espanol</Label>
              <Textarea
                value={hero.subtitle.es}
                onChange={(e) => updateField("subtitle.es", e.target.value)}
                rows={3}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>English</Label>
              <Textarea
                value={hero.subtitle.en}
                onChange={(e) => updateField("subtitle.en", e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* CTA Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Botones CTA</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Primario (ES)</Label>
                <Input
                  value={hero.ctaPrimary.es}
                  onChange={(e) => updateField("ctaPrimary.es", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Primary (EN)</Label>
                <Input
                  value={hero.ctaPrimary.en}
                  onChange={(e) => updateField("ctaPrimary.en", e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Secundario (ES)</Label>
                <Input
                  value={hero.ctaSecondary.es}
                  onChange={(e) => updateField("ctaSecondary.es", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Secondary (EN)</Label>
                <Input
                  value={hero.ctaSecondary.en}
                  onChange={(e) => updateField("ctaSecondary.en", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Estadisticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Anos de Experiencia</Label>
                <Input
                  type="number"
                  value={hero.stats.years}
                  onChange={(e) => updateField("stats.years", parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Proyectos</Label>
                <Input
                  type="number"
                  value={hero.stats.projects}
                  onChange={(e) => updateField("stats.projects", parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Equipos en Flota</Label>
                <Input
                  type="number"
                  value={hero.stats.equipment}
                  onChange={(e) => updateField("stats.equipment", parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Clientes</Label>
                <Input
                  type="number"
                  value={hero.stats.clients}
                  onChange={(e) => updateField("stats.clients", parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Background Image */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Imagen de Fondo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <Label>URL de la Imagen</Label>
              <Input
                value={hero.backgroundImage}
                onChange={(e) => updateField("backgroundImage", e.target.value)}
                placeholder="/images/hero-bg.jpg"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
