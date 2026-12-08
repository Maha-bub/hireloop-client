import type { ReactNode } from "react"

import { requireDashboardRole } from "@/lib/dashboard-session"

export default async function RecruiterDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  await requireDashboardRole("recruiter")

  return <>{children}</>
}
