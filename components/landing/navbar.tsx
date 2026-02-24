"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useLocale } from "@/lib/i18n-context"
import { t } from "@/lib/i18n"

const navLinks = [
  { key: "nav.home", href: "#inicio" },
  { key: "nav.about", href: "#nosotros" },
  { key: "nav.services", href: "#servicios" },
  { key: "nav.equipment", href: "#equipos" },
  { key: "nav.projects", href: "#proyectos" },
  { key: "nav.testimonials", href: "#testimonios" },
  { key: "nav.contact", href: "#contacto" },
]

export function Navbar() {
  const { locale, toggleLocale } = useLocale()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-wamcol-navy-light/20 bg-wamcol-navy/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-wamcol-orange font-sans text-sm font-black tracking-tight text-white">
            W
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none tracking-tight text-white">
              WAMCOL
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-wamcol-orange">
              S.A.S
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-wamcol-navy-light hover:text-white"
            >
              {t(link.key, locale)}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-wamcol-navy-light hover:text-white"
            aria-label={locale === "es" ? "Switch to English" : "Cambiar a Espanol"}
          >
            <Globe className="h-4 w-4" />
            {locale === "es" ? "EN" : "ES"}
          </button>
          <Button
            asChild
            className="bg-wamcol-orange font-semibold text-white hover:bg-wamcol-orange-dark"
          >
            <a href="#contacto">{t("nav.quote", locale)}</a>
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 rounded-md p-2 text-sm font-medium text-white/80 hover:bg-wamcol-navy-light hover:text-white"
            aria-label={locale === "es" ? "Switch to English" : "Cambiar a Espanol"}
          >
            <Globe className="h-4 w-4" />
            {locale === "es" ? "EN" : "ES"}
          </button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-wamcol-navy-light">
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-wamcol-navy-light bg-wamcol-navy text-white">
              <div className="flex flex-col gap-2 pt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-md px-4 py-3 text-base font-medium text-white/80 transition-colors hover:bg-wamcol-navy-light hover:text-white"
                  >
                    {t(link.key, locale)}
                  </a>
                ))}
                <div className="mt-4 px-4">
                  <Button
                    asChild
                    className="w-full bg-wamcol-orange font-semibold text-white hover:bg-wamcol-orange-dark"
                  >
                    <a href="#contacto" onClick={() => setIsOpen(false)}>
                      {t("nav.quote", locale)}
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
