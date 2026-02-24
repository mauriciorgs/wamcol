"use client"

import Link from "next/link"
import { Facebook, Instagram, Linkedin } from "lucide-react"
import { useLocale } from "@/lib/i18n-context"
import { t } from "@/lib/i18n"
import type { SiteConfig } from "@/lib/types"

interface FooterProps {
  config: SiteConfig
}

export function Footer({ config }: FooterProps) {
  const { locale } = useLocale()

  const quickLinks = [
    { key: "nav.home", href: "#inicio" },
    { key: "nav.about", href: "#nosotros" },
    { key: "nav.services", href: "#servicios" },
    { key: "nav.equipment", href: "#equipos" },
    { key: "nav.projects", href: "#proyectos" },
    { key: "nav.contact", href: "#contacto" },
  ]

  const serviceLinks = [
    { es: "Ingenieria Civil", en: "Civil Engineering" },
    { es: "Infraestructura Vial", en: "Road Infrastructure" },
    { es: "Maquinaria Pesada", en: "Heavy Machinery" },
    { es: "Obras Hidraulicas", en: "Hydraulic Works" },
    { es: "Geotecnia", en: "Geotechnical" },
  ]

  return (
    <footer className="bg-wamcol-navy">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-wamcol-orange font-sans text-sm font-black text-white">
                W
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none text-white">WAMCOL</span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-wamcol-orange">
                  S.A.S
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {t("footer.description", locale)}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {config.socialLinks.facebook && (
                <a
                  href={config.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-wamcol-navy-light text-white/60 transition-colors hover:bg-wamcol-orange hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {config.socialLinks.instagram && (
                <a
                  href={config.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-wamcol-navy-light text-white/60 transition-colors hover:bg-wamcol-orange hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {config.socialLinks.linkedin && (
                <a
                  href={config.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-wamcol-navy-light text-white/60 transition-colors hover:bg-wamcol-orange hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.quickLinks", locale)}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-wamcol-orange"
                  >
                    {t(link.key, locale)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.services", locale)}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href="#servicios"
                    className="text-sm text-white/60 transition-colors hover:text-wamcol-orange"
                  >
                    {locale === "es" ? link.es : link.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.contact", locale)}
            </h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <p>{config.address}</p>
              <a href={`tel:${config.phone}`} className="hover:text-wamcol-orange">
                {config.phone}
              </a>
              <a href={`mailto:${config.email}`} className="hover:text-wamcol-orange">
                {config.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-wamcol-navy-light pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} WAMCOL SAS. {t("footer.rights", locale)}.
          </p>
          <Link
            href="/admin"
            className="text-sm text-white/30 transition-colors hover:text-white/50"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
