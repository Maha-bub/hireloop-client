
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { Plus } from "lucide-react"


export function DashboardSidebar() {
    const sidebarMenuItemByRole = {
        admin: [

        ],
        recruiter: []
        ,
        seeker: []
    }
    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup />
                <SidebarGroup />
                <SidebarGroup>
                    <SidebarMenu>
                        {
                            projects.map((project) => (
                                <SidebarMenuItem key={project.name}>
                                    <SidebarMenuButton render={<a href={project.url} />}>
                                        <project.icon />
                                        <span>{project.name}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))
                        }
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}