"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, X as XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLocale } from "@/lib/i18n-context"
import { t, getLocalized } from "@/lib/i18n"
import type { EquipmentRental } from "@/lib/types"

interface PricingSectionProps {
  equipment: EquipmentRental[]
}

const categoryLabels: Record<string, { es: string; en: string }> = {
  excavation: { es: "Excavacion", en: "Excavation" },
  earthworks: { es: "Movimiento de Tierras", en: "Earthworks" },
  lifting: { es: "Izaje", en: "Lifting" },
  transport: { es: "Transporte", en: "Transport" },
}

function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function PricingSection({ equipment }: PricingSectionProps) {
  const { locale } = useLocale()
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const categories = Array.from(new Set(equipment.map((e) => e.category)))
  const filtered =
    activeCategory === "all"
      ? equipment
      : equipment.filter((e) => e.category === activeCategory)

  return (
    <section id="equipos" className="bg-wamcol-navy py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
            {t("pricing.title", locale)}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold text-white sm:text-4xl">
            {t("pricing.subtitle", locale)}
          </h2>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeCategory === "all"
                ? "bg-wamcol-orange text-white"
                : "bg-wamcol-navy-light text-white/70 hover:text-white"
            }`}
          >
            {t("pricing.allEquipment", locale)}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeCategory === cat
                  ? "bg-wamcol-orange text-white"
                  : "bg-wamcol-navy-light text-white/70 hover:text-white"
              }`}
            >
              {getLocalized(categoryLabels[cat] || { es: cat, en: cat }, locale)}
            </button>
          ))}
        </div>

        {/* Equipment Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden border-wamcol-navy-light bg-wamcol-navy-light/50"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.image}
                  alt={getLocalized(item.name, locale)}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge
                    className={
                      item.available
                        ? "bg-emerald-500/90 text-white"
                        : "bg-red-500/90 text-white"
                    }
                  >
                    {item.available ? (
                      <span className="flex items-center gap-1">
                        <Check className="h-3 w-3" />
                        {t("pricing.available", locale)}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <XIcon className="h-3 w-3" />
                        {t("pricing.unavailable", locale)}
                      </span>
                    )}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-white">
                  {getLocalized(item.name, locale)}
                </h3>
                <p className="mt-1 text-sm text-white/50">
                  {getLocalized(item.specs, locale)}
                </p>

                {/* Pricing Table */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-wamcol-navy/80 p-3 text-center">
                    <div className="text-xs font-medium uppercase text-white/50">
                      {t("pricing.hourly", locale)}
                    </div>
                    <div className="mt-1 text-sm font-bold text-wamcol-orange">
                      {formatCOP(item.rates.hourly)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-wamcol-navy/80 p-3 text-center">
                    <div className="text-xs font-medium uppercase text-white/50">
                      {t("pricing.daily", locale)}
                    </div>
                    <div className="mt-1 text-sm font-bold text-wamcol-orange">
                      {formatCOP(item.rates.daily)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-wamcol-navy/80 p-3 text-center">
                    <div className="text-xs font-medium uppercase text-white/50">
                      {t("pricing.monthly", locale)}
                    </div>
                    <div className="mt-1 text-sm font-bold text-wamcol-orange">
                      {formatCOP(item.rates.monthly)}
                    </div>
                  </div>
                </div>

                <Button
                  asChild
                  className="mt-4 w-full bg-wamcol-orange font-semibold text-white hover:bg-wamcol-orange-dark"
                >
                  <a href="#contacto">{t("pricing.requestRental", locale)}</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
