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

  const role = getDashboardRole(user.role)

  return (
    <SidebarProvider className="dark min-h-[calc(100svh-80px)] bg-[#131314] text-white sm:min-h-[calc(100svh-98px)]">
      <DashboardSidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-white/[0.07] bg-[#131314] px-4 sm:px-6">
          <SidebarTrigger className="size-9 rounded-lg border border-white/10 bg-[#19191d] text-white/70 hover:bg-white/10 hover:text-white" />
          <span className="text-xs font-medium tracking-wide text-white/45">
            {role.charAt(0).toUpperCase() + role.slice(1)} workspace
          </span>
        </div>
        <main className="min-h-0 min-w-0 flex-1 bg-[#131314]">{children}</main>
      </div>
    </SidebarProvider>
  )
}
