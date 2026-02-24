"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  Mail,
  Phone,
  Building2,
  CalendarDays,
  Eye,
  Trash2,
  CircleDot,
  CheckCircle2,
  Inbox,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
  markContactAsReadAction,
  deleteContactAction,
} from "@/lib/actions"
import type { ContactSubmission } from "@/lib/types"

interface ContactsManagerClientProps {
  submissions: ContactSubmission[]
}

export function ContactsManagerClient({
  submissions,
}: ContactsManagerClientProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const unreadCount = submissions.filter((s) => !s.read).length
  const sorted = [...submissions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  function handleMarkRead(id: string) {
    startTransition(async () => {
      await markContactAsReadAction(id)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteContactAction(id)
      router.refresh()
    })
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("es-CO", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-foreground">
          Mensajes de Contacto
        </h1>
        <p className="mt-1 text-muted-foreground">
          Gestionar solicitudes recibidas desde el formulario de contacto
        </p>
        {unreadCount > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <Badge className="bg-wamcol-orange text-white">
              {unreadCount} sin leer
            </Badge>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {sorted.map((s) => (
          <Card
            key={s.id}
            className={`transition-colors ${
              !s.read
                ? "border-wamcol-orange/30 bg-wamcol-orange/5"
                : ""
            }`}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Header */}
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {s.read ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <CircleDot className="h-4 w-4 text-wamcol-orange" />
                    )}
                    <span className="font-bold text-foreground">{s.name}</span>
                    {s.serviceInterest && (
                      <Badge variant="secondary">{s.serviceInterest}</Badge>
                    )}
                    {!s.read && (
                      <Badge className="bg-wamcol-orange text-white">
                        Nuevo
                      </Badge>
                    )}
                  </div>

                  {/* Message */}
                  <p className="text-foreground leading-relaxed">{s.message}</p>

                  {/* Contact details */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      <a
                        href={`mailto:${s.email}`}
                        className="text-wamcol-orange underline-offset-2 hover:underline"
                      >
                        {s.email}
                      </a>
                    </span>
                    {s.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        {s.phone}
                      </span>
                    )}
                    {s.company && (
                      <span className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        {s.company}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(s.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 flex-col gap-2">
                  {!s.read && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleMarkRead(s.id)}
                      disabled={isPending}
                      className="gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Leido
                    </Button>
                  )}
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
                        <AlertDialogTitle>Eliminar Mensaje</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta accion eliminara permanentemente el mensaje de &quot;{s.name}&quot;.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(s.id)}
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

      {submissions.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Inbox className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 font-semibold text-foreground">
            Sin mensajes
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Los mensajes enviados desde el formulario de contacto apareceran aqui
          </p>
        </div>
      )}
    </div>
  )
}
