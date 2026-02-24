"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus, Pencil, Trash2, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  createTestimonialAction,
  updateTestimonialAction,
  deleteTestimonialAction,
} from "@/lib/actions"
import type { Testimonial } from "@/lib/types"

interface TestimonialsManagerClientProps {
  testimonials: Testimonial[]
}

export function TestimonialsManagerClient({
  testimonials,
}: TestimonialsManagerClientProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Testimonial | null>(null)
  const [form, setForm] = useState({
    clientName: "",
    company: "",
    role: "",
    quoteEs: "",
    quoteEn: "",
    rating: "5",
    featured: false,
  })

  function openNew() {
    setEditing(null)
    setForm({
      clientName: "",
      company: "",
      role: "",
      quoteEs: "",
      quoteEn: "",
      rating: "5",
      featured: false,
    })
    setDialogOpen(true)
  }

  function openEdit(t: Testimonial) {
    setEditing(t)
    setForm({
      clientName: t.clientName,
      company: t.company,
      role: t.role,
      quoteEs: t.quote.es,
      quoteEn: t.quote.en,
      rating: String(t.rating),
      featured: t.featured,
    })
    setDialogOpen(true)
  }

  function handleSave() {
    startTransition(async () => {
      const data: Testimonial = {
        id: editing?.id || `tst-${Date.now()}`,
        clientName: form.clientName,
        company: form.company,
        role: form.role,
        quote: { es: form.quoteEs, en: form.quoteEn },
        rating: parseInt(form.rating) || 5,
        featured: form.featured,
      }
      if (editing) {
        await updateTestimonialAction(data)
      } else {
        await createTestimonialAction(data)
      }
      setDialogOpen(false)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteTestimonialAction(id)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Testimonios</h1>
          <p className="mt-1 text-muted-foreground">
            Gestionar testimonios y resenas de clientes
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openNew}
              className="gap-2 bg-wamcol-orange text-white hover:bg-wamcol-orange-dark"
            >
              <Plus className="h-4 w-4" /> Agregar Testimonio
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Editar Testimonio" : "Nuevo Testimonio"}
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label>Nombre del Cliente</Label>
                  <Input
                    value={form.clientName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, clientName: e.target.value }))
                    }
                    placeholder="Juan Perez"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Empresa</Label>
                  <Input
                    value={form.company}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, company: e.target.value }))
                    }
                    placeholder="Constructora XYZ"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label>Cargo</Label>
                  <Input
                    value={form.role}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, role: e.target.value }))
                    }
                    placeholder="Gerente de Proyectos"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Calificacion</Label>
                  <Select
                    value={form.rating}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, rating: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {"★".repeat(n)}{"☆".repeat(5 - n)} ({n})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Testimonio (ES)</Label>
                <Textarea
                  value={form.quoteEs}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, quoteEs: e.target.value }))
                  }
                  rows={3}
                  placeholder="Lo que el cliente dijo sobre WAMCOL..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Testimonial (EN)</Label>
                <Textarea
                  value={form.quoteEn}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, quoteEn: e.target.value }))
                  }
                  rows={3}
                  placeholder="What the client said about WAMCOL..."
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={form.featured}
                  onCheckedChange={(v) =>
                    setForm((p) => ({ ...p, featured: v }))
                  }
                />
                <Label>Destacado (mostrar en la pagina principal)</Label>
              </div>
              <Button
                onClick={handleSave}
                disabled={isPending}
                className="bg-wamcol-orange text-white hover:bg-wamcol-orange-dark"
              >
                {isPending ? "Guardando..." : "Guardar"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-4">
        {testimonials.map((t) => (
          <Card key={t.id} className="relative">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-2">
                    <Quote className="h-5 w-5 text-wamcol-orange" />
                    {t.featured && (
                      <Badge className="bg-wamcol-orange text-white">
                        Destacado
                      </Badge>
                    )}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < t.rating
                              ? "fill-wamcol-orange text-wamcol-orange"
                              : "text-border"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="italic text-foreground leading-relaxed">
                    &ldquo;{t.quote.es}&rdquo;
                  </p>
                  <p className="mt-2 text-sm italic text-muted-foreground">
                    &ldquo;{t.quote.en}&rdquo;
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-wamcol-navy text-sm font-bold text-white">
                      {t.clientName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {t.clientName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {t.role} - {t.company}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => openEdit(t)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Eliminar Testimonio</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta accion eliminara permanentemente el testimonio de &quot;{t.clientName}&quot;.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(t.id)}
                          className="bg-destructive text-white hover:bg-destructive/90"
                        >
                          Eliminar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {testimonials.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Quote className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 font-semibold text-foreground">Sin testimonios</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Agrega el primer testimonio de un cliente satisfecho
          </p>
        </div>
      )}
    </div>
  )
}
