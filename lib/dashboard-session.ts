import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import {
  dashboardHomeByRole,
  getDashboardRole,
  type DashboardRole,
} from "@/lib/dashboard"

export const getDashboardUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() })

  return session?.user ?? null
})

export async function requireDashboardRole(role: DashboardRole) {
  const user = await getDashboardUser()

  if (!user) {
    redirect("/sign-in")
  }

  const userRole = getDashboardRole(user.role)

  if (userRole !== role) {
    redirect(dashboardHomeByRole[userRole])
  }

  return user
}
