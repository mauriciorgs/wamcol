import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Dashboard | WAMCOL SAS",
  description: "Panel de administracion de WAMCOL SAS",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
