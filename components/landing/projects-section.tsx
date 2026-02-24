"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useLocale } from "@/lib/i18n-context"
import { t, getLocalized } from "@/lib/i18n"
import type { Project } from "@/lib/types"

interface ProjectsSectionProps {
  projects: Project[]
}

const categoryLabels: Record<string, { es: string; en: string }> = {
  roads: { es: "Infraestructura Vial", en: "Road Infrastructure" },
  hydraulic: { es: "Obras Hidraulicas", en: "Hydraulic Works" },
  structures: { es: "Estructuras", en: "Structures" },
  geotechnical: { es: "Geotecnia", en: "Geotechnical" },
  earthworks: { es: "Movimiento de Tierras", en: "Earthworks" },
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { locale } = useLocale()
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const categories = Array.from(new Set(projects.map((p) => p.category)))
  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="proyectos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
            {t("projects.title", locale)}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
            {t("projects.subtitle", locale)}
          </h2>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeCategory === "all"
                ? "bg-wamcol-orange text-white"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {t("projects.all", locale)}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeCategory === cat
                  ? "bg-wamcol-orange text-white"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {getLocalized(categoryLabels[cat] || { es: cat, en: cat }, locale)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-border/50 transition-all hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={getLocalized(project.title, locale)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wamcol-navy/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-wamcol-orange/90 text-white">
                    {getLocalized(
                      categoryLabels[project.category] || { es: project.category, en: project.category },
                      locale
                    )}
                  </Badge>
                </div>
                {project.featured && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-wamcol-navy/90 text-white">
                      {locale === "es" ? "Destacado" : "Featured"}
                    </Badge>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground">
                  {getLocalized(project.title, locale)}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {getLocalized(project.description, locale)}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.year}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
