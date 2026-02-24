"use client"

import {
  Building2,
  Route,
  Mountain,
  Droplets,
  Factory,
  Layers,
  Truck,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLocale } from "@/lib/i18n-context"
import { t, getLocalized } from "@/lib/i18n"
import type { Service } from "@/lib/types"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Route,
  Mountain,
  Droplets,
  Factory,
  Layers,
  Truck,
}

interface ServicesSectionProps {
  services: Service[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const { locale } = useLocale()

  const featured = services.find((s) => s.featured)
  const regular = services.filter((s) => !s.featured)

  return (
    <section id="servicios" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
            {t("services.title", locale)}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
            {t("services.subtitle", locale)}
          </h2>
        </div>

        {/* Featured Service - Machinery Rental */}
        {featured && (
          <div className="mt-12">
            <Card className="overflow-hidden border-2 border-wamcol-orange/20 bg-gradient-to-r from-wamcol-orange/5 to-wamcol-navy/5">
              <CardContent className="flex flex-col items-center gap-6 p-8 md:flex-row md:p-10">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-wamcol-orange shadow-lg shadow-wamcol-orange/20">
                  <Truck className="h-10 w-10 text-white" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    <h3 className="text-2xl font-extrabold text-foreground">
                      {getLocalized(featured.title, locale)}
                    </h3>
                    <Badge className="bg-wamcol-orange text-white">
                      {locale === "es" ? "Principal" : "Main Service"}
                    </Badge>
                  </div>
                  <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                    {getLocalized(featured.description, locale)}
                  </p>
                </div>
                <a
                  href="#equipos"
                  className="flex shrink-0 items-center gap-2 rounded-lg bg-wamcol-orange px-6 py-3 font-bold text-white transition-colors hover:bg-wamcol-orange-dark"
                >
                  {locale === "es" ? "Ver Equipos" : "View Equipment"}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Regular Services Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regular.map((service) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <Card
                key={service.id}
                className="group border-border/50 transition-all hover:border-wamcol-orange/30 hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-wamcol-navy text-white transition-colors group-hover:bg-wamcol-orange">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">
                    {getLocalized(service.title, locale)}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {getLocalized(service.description, locale)}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
