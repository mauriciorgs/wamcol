"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus, Pencil, Trash2, Truck, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { Switch } from "@/components/ui/switch"
import {
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
  createEquipmentAction,
  updateEquipmentAction,
  deleteEquipmentAction,
} from "@/lib/actions"
import type { Service, EquipmentRental } from "@/lib/types"

interface ServicesManagerClientProps {
  services: Service[]
  equipment: EquipmentRental[]
}

export function ServicesManagerClient({ services, equipment }: ServicesManagerClientProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // Service form state
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [serviceForm, setServiceForm] = useState({
    titleEs: "", titleEn: "", descEs: "", descEn: "", icon: "Building2", featured: false,
  })

  // Equipment form state
  const [equipDialogOpen, setEquipDialogOpen] = useState(false)
  const [editingEquip, setEditingEquip] = useState<EquipmentRental | null>(null)
  const [equipForm, setEquipForm] = useState({
    nameEs: "", nameEn: "", category: "excavation", image: "/images/excavator.jpg",
    specsEs: "", specsEn: "", hourly: 0, daily: 0, monthly: 0, available: true,
  })

  function openEditService(s: Service) {
    setEditingService(s)
    setServiceForm({
      titleEs: s.title.es, titleEn: s.title.en,
      descEs: s.description.es, descEn: s.description.en,
      icon: s.icon, featured: s.featured,
    })
    setServiceDialogOpen(true)
  }

  function openNewService() {
    setEditingService(null)
    setServiceForm({ titleEs: "", titleEn: "", descEs: "", descEn: "", icon: "Building2", featured: false })
    setServiceDialogOpen(true)
  }

  function handleSaveService() {
    startTransition(async () => {
      const data: Service = {
        id: editingService?.id || `srv-${Date.now()}`,
        title: { es: serviceForm.titleEs, en: serviceForm.titleEn },
        description: { es: serviceForm.descEs, en: serviceForm.descEn },
        icon: serviceForm.icon,
        featured: serviceForm.featured,
      }
      if (editingService) {
        await updateServiceAction(data)
      } else {
        await createServiceAction(data)
      }
      setServiceDialogOpen(false)
      router.refresh()
    })
  }

  function handleDeleteService(id: string) {
    startTransition(async () => {
      await deleteServiceAction(id)
      router.refresh()
    })
  }

  function openEditEquip(e: EquipmentRental) {
    setEditingEquip(e)
    setEquipForm({
      nameEs: e.name.es, nameEn: e.name.en, category: e.category, image: e.image,
      specsEs: e.specs.es, specsEn: e.specs.en,
      hourly: e.rates.hourly, daily: e.rates.daily, monthly: e.rates.monthly,
      available: e.available,
    })
    setEquipDialogOpen(true)
  }

  function openNewEquip() {
    setEditingEquip(null)
    setEquipForm({
      nameEs: "", nameEn: "", category: "excavation", image: "/images/excavator.jpg",
      specsEs: "", specsEn: "", hourly: 0, daily: 0, monthly: 0, available: true,
    })
    setEquipDialogOpen(true)
  }

  function handleSaveEquip() {
    startTransition(async () => {
      const data: EquipmentRental = {
        id: editingEquip?.id || `eq-${Date.now()}`,
        name: { es: equipForm.nameEs, en: equipForm.nameEn },
        category: equipForm.category,
        image: equipForm.image,
        specs: { es: equipForm.specsEs, en: equipForm.specsEn },
        rates: { hourly: equipForm.hourly, daily: equipForm.daily, monthly: equipForm.monthly },
        available: equipForm.available,
      }
      if (editingEquip) {
        await updateEquipmentAction(data)
      } else {
        await createEquipmentAction(data)
      }
      setEquipDialogOpen(false)
      router.refresh()
    })
  }

  function handleDeleteEquip(id: string) {
    startTransition(async () => {
      await deleteEquipmentAction(id)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-foreground">Servicios y Precios</h1>
        <p className="mt-1 text-muted-foreground">Gestionar servicios y tarifas de alquiler de equipos</p>
      </div>

      <Tabs defaultValue="services">
        <TabsList className="mb-6">
          <TabsTrigger value="services" className="gap-2">
            <Wrench className="h-4 w-4" /> Servicios
          </TabsTrigger>
          <TabsTrigger value="equipment" className="gap-2">
            <Truck className="h-4 w-4" /> Equipos y Tarifas
          </TabsTrigger>
        </TabsList>

        {/* Services Tab */}
        <TabsContent value="services">
          <div className="mb-4 flex justify-end">
            <Dialog open={serviceDialogOpen} onOpenChange={setServiceDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openNewService} className="gap-2 bg-wamcol-orange text-white hover:bg-wamcol-orange-dark">
                  <Plus className="h-4 w-4" /> Agregar Servicio
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>{editingService ? "Editar Servicio" : "Nuevo Servicio"}</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label>Titulo (ES)</Label>
                      <Input value={serviceForm.titleEs} onChange={(e) => setServiceForm((p) => ({ ...p, titleEs: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Title (EN)</Label>
                      <Input value={serviceForm.titleEn} onChange={(e) => setServiceForm((p) => ({ ...p, titleEn: e.target.value }))} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label>Descripcion (ES)</Label>
                    <Textarea value={serviceForm.descEs} onChange={(e) => setServiceForm((p) => ({ ...p, descEs: e.target.value }))} rows={3} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label>Description (EN)</Label>
                    <Textarea value={serviceForm.descEn} onChange={(e) => setServiceForm((p) => ({ ...p, descEn: e.target.value }))} rows={3} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label>Icono (Lucide)</Label>
                      <Input value={serviceForm.icon} onChange={(e) => setServiceForm((p) => ({ ...p, icon: e.target.value }))} placeholder="Building2, Route, etc." />
                    </div>
                    <div className="flex items-center gap-3 pt-6">
                      <Switch checked={serviceForm.featured} onCheckedChange={(v) => setServiceForm((p) => ({ ...p, featured: v }))} />
                      <Label>Destacado</Label>
                    </div>
                  </div>
                  <Button onClick={handleSaveService} disabled={isPending} className="bg-wamcol-orange text-white hover:bg-wamcol-orange-dark">
                    {isPending ? "Guardando..." : "Guardar"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex flex-col gap-3">
            {services.map((s) => (
              <Card key={s.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-wamcol-navy text-white">
                      <Wrench className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-foreground">
                        {s.title.es}
                        {s.featured && <Badge className="bg-wamcol-orange text-white">Principal</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground">{s.title.en}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => openEditService(s)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="icon" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Eliminar Servicio</AlertDialogTitle>
                          <AlertDialogDescription>Esta accion no se puede deshacer.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteService(s.id)} className="bg-destructive text-white">Eliminar</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Equipment Tab */}
        <TabsContent value="equipment">
          <div className="mb-4 flex justify-end">
            <Dialog open={equipDialogOpen} onOpenChange={setEquipDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openNewEquip} className="gap-2 bg-wamcol-orange text-white hover:bg-wamcol-orange-dark">
                  <Plus className="h-4 w-4" /> Agregar Equipo
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>{editingEquip ? "Editar Equipo" : "Nuevo Equipo"}</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label>Nombre (ES)</Label>
                      <Input value={equipForm.nameEs} onChange={(e) => setEquipForm((p) => ({ ...p, nameEs: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Name (EN)</Label>
                      <Input value={equipForm.nameEn} onChange={(e) => setEquipForm((p) => ({ ...p, nameEn: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label>Categoria</Label>
                      <Input value={equipForm.category} onChange={(e) => setEquipForm((p) => ({ ...p, category: e.target.value }))} placeholder="excavation, earthworks, etc." />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>URL Imagen</Label>
                      <Input value={equipForm.image} onChange={(e) => setEquipForm((p) => ({ ...p, image: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label>Especificaciones (ES)</Label>
                      <Input value={equipForm.specsEs} onChange={(e) => setEquipForm((p) => ({ ...p, specsEs: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Specs (EN)</Label>
                      <Input value={equipForm.specsEn} onChange={(e) => setEquipForm((p) => ({ ...p, specsEn: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label>Tarifa/Hora (COP)</Label>
                      <Input type="number" value={equipForm.hourly} onChange={(e) => setEquipForm((p) => ({ ...p, hourly: parseInt(e.target.value) || 0 }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Tarifa/Dia (COP)</Label>
                      <Input type="number" value={equipForm.daily} onChange={(e) => setEquipForm((p) => ({ ...p, daily: parseInt(e.target.value) || 0 }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Tarifa/Mes (COP)</Label>
                      <Input type="number" value={equipForm.monthly} onChange={(e) => setEquipForm((p) => ({ ...p, monthly: parseInt(e.target.value) || 0 }))} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={equipForm.available} onCheckedChange={(v) => setEquipForm((p) => ({ ...p, available: v }))} />
                    <Label>Disponible</Label>
                  </div>
                  <Button onClick={handleSaveEquip} disabled={isPending} className="bg-wamcol-orange text-white hover:bg-wamcol-orange-dark">
                    {isPending ? "Guardando..." : "Guardar"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex flex-col gap-3">
            {equipment.map((e) => (
              <Card key={e.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-wamcol-orange/10">
                      <Truck className="h-5 w-5 text-wamcol-orange" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-foreground">
                        {e.name.es}
                        <Badge className={e.available ? "bg-emerald-500 text-white" : "bg-red-500 text-white"}>
                          {e.available ? "Disponible" : "No Disponible"}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Hora: ${e.rates.hourly.toLocaleString()} | Dia: ${e.rates.daily.toLocaleString()} | Mes: ${e.rates.monthly.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => openEditEquip(e)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="icon" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Eliminar Equipo</AlertDialogTitle>
                          <AlertDialogDescription>Esta accion no se puede deshacer.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteEquip(e.id)} className="bg-destructive text-white">Eliminar</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
