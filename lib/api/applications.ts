export const applicationStatuses = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Rejected",
  "Offered",
] as const

export type ApplicationStatus = (typeof applicationStatuses)[number]

// Job and applicant snapshots keep the application readable if either profile
// changes after the application is submitted.
export type JobApplication = {
  jobId: string
  userId: string
  applicantName: string
  email: string
  jobTitle: string
  companyName: string
  location: string
  jobType: string
  requirements: string
  responsibilities: string
  dateApplied: string
  status: ApplicationStatus
}

export type NewJobApplication = Omit<
  JobApplication,
  "userId" | "applicantName" | "email" | "dateApplied" | "status"
>
