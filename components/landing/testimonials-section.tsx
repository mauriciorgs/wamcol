"use client"

import { useState, useEffect, useCallback } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/lib/i18n-context"
import { t, getLocalized } from "@/lib/i18n"
import type { Testimonial } from "@/lib/types"

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const { locale } = useLocale()
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  if (testimonials.length === 0) return null

  return (
    <section id="testimonios" className="bg-muted py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wamcol-orange">
            {t("testimonials.title", locale)}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
            {t("testimonials.subtitle", locale)}
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative mt-12">
          <div className="mx-auto max-w-3xl">
            <Card className="border-border/50 bg-card">
              <CardContent className="relative p-8 sm:p-12">
                <Quote className="absolute top-6 left-6 h-10 w-10 text-wamcol-orange/15 sm:top-8 sm:left-8 sm:h-14 sm:w-14" />
                <div className="relative">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonials[current].rating
                            ? "fill-wamcol-orange text-wamcol-orange"
                            : "text-border"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="mt-6 text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
                    {'"'}{getLocalized(testimonials[current].quote, locale)}{'"'}
                  </blockquote>

                  {/* Author */}
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-wamcol-orange text-lg font-bold text-white">
                      {testimonials[current].clientName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-foreground">
                        {testimonials[current].clientName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonials[current].role} - {testimonials[current].company}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-border"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-wamcol-orange"
                      : "w-2.5 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-border"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
