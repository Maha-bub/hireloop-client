export type DashboardRole = "admin" | "recruiter" | "seeker"

export const dashboardHomeByRole: Record<DashboardRole, string> = {
  seeker: "/dashboard/seeker",
  recruiter: "/dashboard/recruiter",
  admin: "/dashboard/admin",
}

export function getDashboardRole(value: unknown): DashboardRole {
  return value === "admin" || value === "recruiter" || value === "seeker"
    ? value
    : "seeker"
}
