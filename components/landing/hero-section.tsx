"use client"

import Image from "next/image"
import { ArrowRight, ChevronDown, HardHat, Calendar, Truck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/lib/i18n-context"
import { getLocalized } from "@/lib/i18n"
import type { HeroContent } from "@/lib/types"

interface HeroSectionProps {
  hero: HeroContent
}

export function HeroSection({ hero }: HeroSectionProps) {
  const { locale } = useLocale()

  const stats = [
    { icon: Calendar, value: `${hero.stats.years}+`, labelEs: "Anos de Experiencia", labelEn: "Years of Experience" },
    { icon: HardHat, value: `${hero.stats.projects}+`, labelEs: "Proyectos Ejecutados", labelEn: "Projects Completed" },
    { icon: Truck, value: `${hero.stats.equipment}+`, labelEs: "Equipos en Flota", labelEn: "Fleet Equipment" },
    { icon: Users, value: `${hero.stats.clients}+`, labelEs: "Clientes Satisfechos", labelEn: "Satisfied Clients" },
  ]

  return (
    <section id="inicio" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={hero.backgroundImage}
          alt="WAMCOL SAS - Heavy machinery at construction site"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-wamcol-navy/95 via-wamcol-navy/80 to-wamcol-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-wamcol-navy/90 via-transparent to-wamcol-navy/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-32 lg:px-8">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-wamcol-orange/30 bg-wamcol-orange/10 px-4 py-1.5 backdrop-blur-sm">
          <div className="h-2 w-2 animate-pulse rounded-full bg-wamcol-orange" />
          <span className="text-sm font-medium text-wamcol-orange">
            {locale === "es" ? "Lider en Ingenieria Civil y Maquinaria Pesada" : "Leader in Civil Engineering & Heavy Machinery"}
          </span>
        </div>

        {/* Title */}
        <h1 className="max-w-4xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {getLocalized(hero.title, locale)}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
          {getLocalized(hero.subtitle, locale)}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="gap-2 bg-wamcol-orange px-8 text-base font-bold text-white shadow-lg shadow-wamcol-orange/25 hover:bg-wamcol-orange-dark"
          >
            <a href="#contacto">
              {getLocalized(hero.ctaPrimary, locale)}
              <ArrowRight className="h-5 w-5" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="gap-2 border-white/30 bg-white/5 px-8 text-base font-bold text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10 hover:text-white"
          >
            <a href="#equipos">
              {getLocalized(hero.ctaSecondary, locale)}
            </a>
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 border-t border-white/10 bg-wamcol-navy/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-6 py-6 transition-colors hover:bg-white/5 lg:px-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-wamcol-orange/10">
                <stat.icon className="h-6 w-6 text-wamcol-orange" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                <div className="text-sm text-white/60">
                  {locale === "es" ? stat.labelEs : stat.labelEn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-white/40" />
      </div>
    </section>
  )
}
