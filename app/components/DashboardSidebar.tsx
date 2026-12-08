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

export type DashboardRole = "admin" | "recruiter" | "seeker"

export type SidebarNavItem = {
    name: string
    url: string
    icon: LucideIcon
}

// Labels and order come from the "HL 2.0/Sidebar" variants in hireloop.fig;
// URLs follow the dashboard routes in app/assets/Project requirements.md.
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

function getRoleFromPathname(pathname: string): DashboardRole {
    const segment = pathname.split("/")[3]
    return segment === "admin" || segment === "recruiter" ? segment : "seeker"
}

function isActivePath(pathname: string, url: string, home: string) {
    if (pathname === url) return true
    return url !== home && pathname.startsWith(`${url}/`)
}

export function DashboardSidebar() {
    const pathname = usePathname()
    const role = getRoleFromPathname(pathname)
    const menuItems = sidebarMenuItemByRole[role]
    const home = menuItems[0].url

    console.log({
        pathname,
        role,
        menuItems,
    })

    // বাকি code

    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {menuItems.map((item) => (
                                <SidebarMenuItem key={item.name}>
                                    <SidebarMenuButton
                                        isActive={isActivePath(pathname, item.url, home)}
                                        render={<Link href={item.url} />}
                                    >
                                        <item.icon />
                                        <span>{item.name}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}
