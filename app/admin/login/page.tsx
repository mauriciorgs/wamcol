"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Lock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { loginAction } from "@/lib/actions"

export default function AdminLoginPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const result = await loginAction(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-wamcol-navy px-4">
      <Card className="w-full max-w-md border-wamcol-navy-light bg-wamcol-navy-light/50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-wamcol-orange">
            <Lock className="h-7 w-7 text-white" />
          </div>
          <CardTitle className="text-2xl font-extrabold text-white">Admin Dashboard</CardTitle>
          <CardDescription className="text-white/60">
            WAMCOL SAS - Panel de Administracion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="text-white/80">
                Contrasena / Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Ingrese la contrasena"
                className="border-wamcol-navy-light bg-wamcol-navy text-white placeholder:text-white/30"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="w-full bg-wamcol-orange font-bold text-white hover:bg-wamcol-orange-dark"
            >
              {isPending ? "Verificando..." : "Ingresar"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-white/30">
            Default password: wamcol2024admin
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
