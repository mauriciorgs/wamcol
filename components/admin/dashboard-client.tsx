"use client"

import { Wrench, Truck, FolderOpen, MessageSquare, Mail, MailOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ContactSubmission } from "@/lib/types"

interface DashboardClientProps {
  stats: {
    services: number
    equipment: number
    projects: number
    testimonials: number
    contacts: number
    unreadContacts: number
  }
  recentContacts: ContactSubmission[]
}

const statCards = [
  { key: "services" as const, label: "Servicios", icon: Wrench, color: "bg-blue-500" },
  { key: "equipment" as const, label: "Equipos", icon: Truck, color: "bg-wamcol-orange" },
  { key: "projects" as const, label: "Proyectos", icon: FolderOpen, color: "bg-emerald-500" },
  { key: "testimonials" as const, label: "Testimonios", icon: MessageSquare, color: "bg-amber-500" },
  { key: "contacts" as const, label: "Contactos", icon: Mail, color: "bg-wamcol-navy" },
]

export function AdminDashboardClient({ stats, recentContacts }: DashboardClientProps) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Panel de control de WAMCOL SAS
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => (
          <Card key={card.key}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.color} text-white`}>
                <card.icon className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-foreground">{stats[card.key]}</div>
                <div className="text-sm text-muted-foreground">{card.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Unread Badge */}
      {stats.unreadContacts > 0 && (
        <div className="mt-4 rounded-lg border border-wamcol-orange/20 bg-wamcol-orange/5 p-4">
          <div className="flex items-center gap-3">
            <MailOpen className="h-5 w-5 text-wamcol-orange" />
            <span className="font-medium text-foreground">
              {stats.unreadContacts} mensaje{stats.unreadContacts > 1 ? "s" : ""} sin leer
            </span>
            <Badge className="bg-wamcol-orange text-white">{stats.unreadContacts}</Badge>
          </div>
        </div>
      )}

      {/* Recent Contacts */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Mensajes Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          {recentContacts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay mensajes aun.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-start justify-between gap-4 rounded-lg border border-border p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">{contact.name}</span>
                      {!contact.read && (
                        <Badge variant="secondary" className="bg-wamcol-orange/10 text-wamcol-orange">
                          Nuevo
                        </Badge>
                      )}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{contact.email}</div>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {contact.message}
                    </p>
                  </div>
                  <div className="shrink-0 text-xs text-muted-foreground">
                    {new Date(contact.createdAt).toLocaleDateString("es-CO")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
