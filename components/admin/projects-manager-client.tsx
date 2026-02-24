"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Plus, Pencil, Trash2, MapPin, CalendarDays } from "lucide-react"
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
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
} from "@/lib/actions"
import type { Project } from "@/lib/types"

const categoryLabels: Record<string, string> = {
  roads: "Infraestructura Vial",
  hydraulic: "Obras Hidraulicas",
  structures: "Estructuras",
  geotechnical: "Geotecnia",
  earthworks: "Movimientos de Tierra",
}

interface ProjectsManagerClientProps {
  projects: Project[]
}

export function ProjectsManagerClient({ projects }: ProjectsManagerClientProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [form, setForm] = useState({
    titleEs: "",
    titleEn: "",
    descEs: "",
    descEn: "",
    category: "roads",
    image: "/images/about-bg.jpg",
    location: "",
    year: new Date().getFullYear(),
    featured: false,
  })

  function openNew() {
    setEditing(null)
    setForm({
      titleEs: "",
      titleEn: "",
      descEs: "",
      descEn: "",
      category: "roads",
      image: "/images/about-bg.jpg",
      location: "",
      year: new Date().getFullYear(),
      featured: false,
    })
    setDialogOpen(true)
  }

  function openEdit(p: Project) {
    setEditing(p)
    setForm({
      titleEs: p.title.es,
      titleEn: p.title.en,
      descEs: p.description.es,
      descEn: p.description.en,
      category: p.category,
      image: p.image,
      location: p.location,
      year: p.year,
      featured: p.featured,
    })
    setDialogOpen(true)
  }

  function handleSave() {
    startTransition(async () => {
      const data: Project = {
        id: editing?.id || `prj-${Date.now()}`,
        title: { es: form.titleEs, en: form.titleEn },
        description: { es: form.descEs, en: form.descEn },
        category: form.category,
        image: form.image,
        location: form.location,
        year: form.year,
        featured: form.featured,
      }
      if (editing) {
        await updateProjectAction(data)
      } else {
        await createProjectAction(data)
      }
      setDialogOpen(false)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteProjectAction(id)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Proyectos</h1>
          <p className="mt-1 text-muted-foreground">Gestionar portafolio de proyectos realizados</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openNew}
              className="gap-2 bg-wamcol-orange text-white hover:bg-wamcol-orange-dark"
            >
              <Plus className="h-4 w-4" /> Agregar Proyecto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Editar Proyecto" : "Nuevo Proyecto"}
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label>Titulo (ES)</Label>
                  <Input
                    value={form.titleEs}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, titleEs: e.target.value }))
                    }
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Title (EN)</Label>
                  <Input
                    value={form.titleEn}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, titleEn: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Descripcion (ES)</Label>
                <Textarea
                  value={form.descEs}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, descEs: e.target.value }))
                  }
                  rows={3}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Description (EN)</Label>
                <Textarea
                  value={form.descEn}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, descEn: e.target.value }))
                  }
                  rows={3}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label>Categoria</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, category: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(categoryLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>URL Imagen</Label>
                  <Input
                    value={form.image}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, image: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label>Ubicacion</Label>
                  <Input
                    value={form.location}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, location: e.target.value }))
                    }
                    placeholder="Ciudad, Departamento"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Ano</Label>
                  <Input
                    type="number"
                    value={form.year}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        year: parseInt(e.target.value) || new Date().getFullYear(),
                      }))
                    }
                  />
                </div>
                <div className="flex items-center gap-3 pt-6">
                  <Switch
                    checked={form.featured}
                    onCheckedChange={(v) =>
                      setForm((p) => ({ ...p, featured: v }))
                    }
                  />
                  <Label>Destacado</Label>
                </div>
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.id} className="group overflow-hidden">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={p.image}
                alt={p.title.es}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-wamcol-navy/40" />
              {p.featured && (
                <Badge className="absolute left-3 top-3 bg-wamcol-orange text-white">
                  Destacado
                </Badge>
              )}
              <Badge
                variant="secondary"
                className="absolute right-3 top-3 bg-white/90 text-wamcol-navy"
              >
                {categoryLabels[p.category] || p.category}
              </Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-foreground">{p.title.es}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                {p.description.es}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {p.location}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  {p.year}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEdit(p)}
                  className="gap-1.5"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Editar
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1.5 text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Eliminar
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Eliminar Proyecto</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta accion eliminara permanentemente el proyecto &quot;{p.title.es}&quot;.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(p.id)}
                        className="bg-destructive text-white hover:bg-destructive/90"
                      >
                        Eliminar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Plus className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 font-semibold text-foreground">Sin proyectos</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Agrega tu primer proyecto al portafolio
          </p>
        </div>
      )}
    </div>
  )
}
