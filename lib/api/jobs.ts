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

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

async function readResponse<T>(response: Response): Promise<T> {
  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      result?.message || result?.error || `Jobs API error (${response.status}).`,
    )
  }

  return result as T
}

export async function getJobs(): Promise<ManagedJob[]> {
  const response = await fetch(`${BASE_URL}/jobs`, { cache: "no-store" })
  const result = await readResponse<ManagedJob[] | { jobs: ManagedJob[] }>(response)

  if (Array.isArray(result)) return result
  if (result && Array.isArray(result.jobs)) return result.jobs
  throw new Error("The jobs API returned an unexpected response.")
}

export async function deleteJob(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(id)}`, {
    method: "DELETE",
  })
  await readResponse<unknown>(response)
}

export async function updateJob(
  id: string,
  changes: Partial<ManagedJob>,
): Promise<ManagedJob> {
  const response = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  })
  return readResponse<ManagedJob>(response)
}
