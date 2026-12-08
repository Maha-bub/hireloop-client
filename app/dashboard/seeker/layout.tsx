import type { ReactNode } from "react"

import { requireDashboardRole } from "@/lib/dashboard-session"

export default async function SeekerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  await requireDashboardRole("seeker")

  return <>{children}</>
}
