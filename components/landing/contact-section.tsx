"use client"

import { useState, useTransition } from "react"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useLocale } from "@/lib/i18n-context"
import { t } from "@/lib/i18n"
import { submitContactForm } from "@/lib/actions"
import type { SiteConfig } from "@/lib/types"

interface ContactSectionProps {
  config: SiteConfig
}

const serviceOptions = [
  { value: "civil-engineering", es: "Ingenieria Civil", en: "Civil Engineering" },
  { value: "road-infrastructure", es: "Infraestructura Vial", en: "Road Infrastructure" },
  { value: "geotechnical", es: "Obras Geotecnicas", en: "Geotechnical Works" },
  { value: "hydraulic", es: "Obras Hidraulicas", en: "Hydraulic Works" },
  { value: "structures", es: "Estructuras", en: "Structures" },
  { value: "earthworks", es: "Rellenos y Movimiento de Tierras", en: "Landfills & Earthworks" },
  { value: "machinery-rental", es: "Alquiler de Maquinaria", en: "Machinery Rental" },
]

export function ContactSection({ config }: ContactSectionProps) {
  const { locale } = useLocale()
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        await submitContactForm(formData)
        setStatus("success")
        setTimeout(() => setStatus("idle"), 5000)
      } catch {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 5000)
      }
    })
  }

  return (
    <section id="contacto" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
            {t("contact.title", locale)}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
            {t("contact.subtitle", locale)}
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-12 lg:flex-row">
          {/* Contact Form */}
          <div className="flex-1">
            <form action={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">{t("contact.name", locale)}</Label>
                  <Input id="name" name="name" required placeholder={t("contact.name", locale)} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">{t("contact.email", locale)}</Label>
                  <Input id="email" name="email" type="email" required placeholder={t("contact.email", locale)} />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">{t("contact.phone", locale)}</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+57 300 123 4567" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="company">{t("contact.company", locale)}</Label>
                  <Input id="company" name="company" placeholder={t("contact.company", locale)} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="serviceInterest">{t("contact.service", locale)}</Label>
                <Select name="serviceInterest">
                  <SelectTrigger>
                    <SelectValue placeholder={t("contact.selectService", locale)} />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {locale === "es" ? opt.es : opt.en}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">{t("contact.message", locale)}</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder={locale === "es" ? "Describa su proyecto o consulta..." : "Describe your project or inquiry..."}
                />
              </div>

              {status === "success" && (
                <div className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
                  {t("contact.success", locale)}
                </div>
              )}
              {status === "error" && (
                <div className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                  {t("contact.error", locale)}
                </div>
              )}

              <Button
                type="submit"
                disabled={isPending}
                className="gap-2 bg-wamcol-orange font-bold text-white hover:bg-wamcol-orange-dark"
                size="lg"
              >
                <Send className="h-4 w-4" />
                {isPending ? t("contact.sending", locale) : t("contact.send", locale)}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="w-full lg:w-96">
            <div className="flex flex-col gap-6 rounded-2xl bg-wamcol-navy p-8">
              <h3 className="text-xl font-bold text-white">
                {locale === "es" ? "Informacion de Contacto" : "Contact Information"}
              </h3>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-wamcol-orange/10">
                  <MapPin className="h-5 w-5 text-wamcol-orange" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t("contact.address", locale)}</div>
                  <div className="mt-1 text-sm text-white/60">{config.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-wamcol-orange/10">
                  <Phone className="h-5 w-5 text-wamcol-orange" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t("contact.phoneLabel", locale)}</div>
                  <a href={`tel:${config.phone}`} className="mt-1 text-sm text-wamcol-orange hover:underline">
                    {config.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-wamcol-orange/10">
                  <Mail className="h-5 w-5 text-wamcol-orange" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t("contact.emailLabel", locale)}</div>
                  <a href={`mailto:${config.email}`} className="mt-1 text-sm text-wamcol-orange hover:underline">
                    {config.email}
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              {config.socialLinks.whatsapp && (
                <a
                  href={config.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white transition-colors hover:bg-emerald-700"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
