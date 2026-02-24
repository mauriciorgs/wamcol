"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Image as ImageIcon,
  Wrench,
  FolderOpen,
  MessageSquare,
  Mail,
  LogOut,
  ArrowLeft,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { logoutAction } from "@/lib/actions"
import { useState } from "react"

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Hero", href: "/admin/hero", icon: ImageIcon },
  { label: "Servicios y Precios", href: "/admin/services", icon: Wrench },
  { label: "Proyectos", href: "/admin/projects", icon: FolderOpen },
  { label: "Testimonios", href: "/admin/testimonials", icon: MessageSquare },
  { label: "Contacto", href: "/admin/contacts", icon: Mail },
]

function SidebarContent({ pathname }: { pathname: string }) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b border-wamcol-navy-light p-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-wamcol-orange text-sm font-black text-white">
          W
        </div>
        <div>
          <span className="text-base font-bold text-white">WAMCOL</span>
          <span className="ml-1 text-xs text-wamcol-orange">Admin</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-wamcol-orange text-white"
                      : "text-white/60 hover:bg-wamcol-navy-light hover:text-white"
                  )}
                >
                  <item.icon className="h-4.5 w-4.5" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer Actions */}
      <div className="flex flex-col gap-2 border-t border-wamcol-navy-light p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-wamcol-navy-light hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Ver Sitio Web
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
            Cerrar Sesion
          </button>
        </form>
      </div>
    </div>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-wamcol-navy lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <SidebarContent pathname={pathname} />
        </div>
      </aside>

      {/* Mobile Header + Content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4 lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle sidebar</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 border-wamcol-navy-light bg-wamcol-navy p-0">
              <SidebarContent pathname={pathname} />
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-wamcol-orange text-xs font-black text-white">
              W
            </div>
            <span className="font-bold text-foreground">Admin</span>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-x-hidden p-4 lg:p-8">{children}</div>
      </div>
    </div>
  )
}
