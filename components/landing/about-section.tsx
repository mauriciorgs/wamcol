"use client"

import Image from "next/image"
import { Target, Eye, Shield, Lightbulb } from "lucide-react"
import { useLocale } from "@/lib/i18n-context"
import { t, getLocalized } from "@/lib/i18n"
import type { SiteConfig } from "@/lib/types"

interface AboutSectionProps {
  config: SiteConfig
}

const valueIcons = [Target, Shield, Lightbulb, Eye]

export function AboutSection({ config }: AboutSectionProps) {
  const { locale } = useLocale()

  return (
    <section id="nosotros" className="bg-wamcol-navy py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          {/* Image Side */}
          <div className="relative w-full lg:w-1/2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-bg.jpg"
                alt="WAMCOL SAS infrastructure project"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wamcol-navy/60 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 rounded-xl border border-wamcol-orange/20 bg-wamcol-navy-light/90 p-5 shadow-xl backdrop-blur-sm sm:right-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-wamcol-orange">
                  <span className="text-xl font-black text-white">15+</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{t("about.experience", locale)}</div>
                  <div className="text-xs text-white/60">
                    {locale === "es" ? "Construyendo Colombia" : "Building Colombia"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
              {t("about.title", locale)}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-extrabold text-white sm:text-4xl">
              {locale === "es"
                ? "Experiencia y Compromiso en Cada Obra"
                : "Experience and Commitment in Every Project"}
            </h2>

            {/* Mission */}
            <div className="mt-8">
              <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                <Target className="h-5 w-5 text-wamcol-orange" />
                {t("about.missionLabel", locale)}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-white/70">
                {getLocalized(config.mission, locale)}
              </p>
            </div>

            {/* Vision */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                <Eye className="h-5 w-5 text-wamcol-orange" />
                {t("about.visionLabel", locale)}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-white/70">
                {getLocalized(config.vision, locale)}
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {config.values.map((value, i) => {
                const Icon = valueIcons[i % valueIcons.length]
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-lg border border-wamcol-navy-light bg-wamcol-navy-light/50 p-3"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-wamcol-orange" />
                    <span className="text-sm font-medium text-white">
                      {getLocalized(value, locale)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
