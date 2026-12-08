import type { ReactNode } from "react"
import { redirect } from "next/navigation"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { getDashboardRole } from "@/lib/dashboard"
import { getDashboardUser } from "@/lib/dashboard-session"

import { DashboardSidebar } from "../components/DashboardSidebar"

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const user = await getDashboardUser()

  if (!user) {
    redirect("/sign-in")
  }

  return (
    <SidebarProvider>
      <DashboardSidebar role={getDashboardRole(user.role)} />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}
