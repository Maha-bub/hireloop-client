import { redirect } from "next/navigation"

import { dashboardHomeByRole, getDashboardRole } from "@/lib/dashboard"
import { getDashboardUser } from "@/lib/dashboard-session"

export default async function DashboardIndexPage() {
  const user = await getDashboardUser()

  if (!user) {
    redirect("/sign-in")
  }

  redirect(dashboardHomeByRole[getDashboardRole(user.role)])
}
