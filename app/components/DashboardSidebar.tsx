"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  FileText,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import type { DashboardRole } from "@/lib/dashboard"

export type { DashboardRole } from "@/lib/dashboard"

export type SidebarNavItem = {
  name: string
  url: string
  icon: LucideIcon
}

export const sidebarMenuItemByRole: Record<DashboardRole, SidebarNavItem[]> = {
  seeker: [
    { name: "Dashboard", url: "/dashboard/seeker", icon: LayoutDashboard },
    { name: "Jobs", url: "/dashboard/seeker/jobs", icon: BriefcaseBusiness },
    { name: "Saved Jobs", url: "/dashboard/seeker/saved", icon: Bookmark },
    {
      name: "Applications",
      url: "/dashboard/seeker/applications",
      icon: FileText,
    },
    { name: "Billing", url: "/dashboard/seeker/billing", icon: CreditCard },
    { name: "Settings", url: "/dashboard/seeker/settings", icon: Settings },
  ],

  recruiter: [
    { name: "Dashboard", url: "/dashboard/recruiter", icon: LayoutDashboard },
    {
      name: "My Company",
      url: "/dashboard/recruiter/company",
      icon: Building2,
    },
    {
      name: "Add New Jobs",
      url: "/dashboard/recruiter/jobs/new",
      icon: PlusCircle,
    },
    {
      name: "Manage Jobs",
      url: "/dashboard/recruiter/jobs",
      icon: BriefcaseBusiness,
    },
    {
      name: "Applications",
      url: "/dashboard/recruiter/applications",
      icon: Users,
    },
    { name: "Settings", url: "/dashboard/recruiter/settings", icon: Settings },
  ],

  admin: [
    { name: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Users", url: "/dashboard/admin/users", icon: Users },
    { name: "Companies", url: "/dashboard/admin/companies", icon: Building2 },
    { name: "Jobs", url: "/dashboard/admin/jobs", icon: BriefcaseBusiness },
    { name: "Payments", url: "/dashboard/admin/payments", icon: CreditCard },
    { name: "Settings", url: "/dashboard/admin/settings", icon: Settings },
  ],
}

function getActiveUrl(pathname: string, items: SidebarNavItem[]) {
  return items
    .map((item) => item.url)
    .filter((url) => pathname === url || pathname.startsWith(`${url}/`))
    .sort((a, b) => b.length - a.length)[0]
}

export function DashboardSidebar({ role }: { role: DashboardRole }) {
  const pathname = usePathname()
  const menuItems = sidebarMenuItemByRole[role]
  const home = menuItems[0].url
  const activeUrl = getActiveUrl(pathname, menuItems)

  return (
    <Sidebar className="top-20 h-[calc(100svh-5rem)] border-r border-sidebar-border bg-sidebar sm:top-[6.125rem] sm:h-[calc(100svh-6.125rem)]">
      <SidebarHeader className="px-5 py-5">
        <Link
          href={home}
          className="text-xl font-bold tracking-tight text-white"
        >
          Hire<span className="text-[#766dff]">Loop</span>
        </Link>
        <p className="mt-1 text-xs text-white/40">
          {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
        </p>
      </SidebarHeader>

      <SidebarContent className="px-3 py-3">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {menuItems.map((item) => {
                const active = item.url === activeUrl

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.name}
                      render={<Link href={item.url} />}
                      className={`h-11 rounded-xl px-3 transition-all ${
                        active
                          ? "bg-[#5c53fe] text-white hover:bg-[#5c53fe] hover:text-white"
                          : "text-white/60 hover:bg-white/5 hover:text-white"
                      } `}
                    >
                      <item.icon className="size-[18px] shrink-0" />
                      <span className="font-medium">{item.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-white/10 px-4 py-4">
        <p className="text-center text-xs text-white/35">
          © 2026 HireLoop. All rights reserved.
        </p>
      </SidebarFooter>
    </Sidebar>
  )
}
