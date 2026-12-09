export type JobStatus = "Active" | "Closed" | "Draft"

export type ManagedJob = {
  _id: string
  title: string
  company: string
  category: string
  jobType: string
  isRemote: boolean
  location: string
  deadline: string
  minSalary: string
  maxSalary: string
  frequency: string
  responsibilities: string
  requirements: string
  status: JobStatus
  applicants: number
  posted: string
}


