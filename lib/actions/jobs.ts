'use server'

import type { ManagedJob } from "../api/jobs"

export type JobFormEntries = {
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
    status: "Active" | "Closed"
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'

export default async function CreateJobs(data: JobFormEntries) {
    if (data.status !== "Active" && data.status !== "Closed") {
        return { success: false, error: "Choose Active or Closed as the job status." }
    }

    try {
        const response = await fetch(`${BASE_URL}/jobs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        const result = await response.json().catch(() => null)

        if (!response.ok) {
            return {
                success: false,
                error:
                    result?.message ||
                    result?.error ||
                    `Could not create job (HTTP ${response.status}).`,
            }
        }

        return { success: true, data: result }
    } catch {
        return {
            success: false,
            error: `Could not reach the jobs API at ${BASE_URL}. Check that the API is running and NEXT_PUBLIC_API_BASE_URL is correct.`,
        }
    }
}


export async function deleteJob(id: string): Promise<{ deletedCount: number }> {
    const response = await fetch(`${BASE_URL}/jobs/${id}`, {
        method: "DELETE",
    })
    const result = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(
            result?.message || result?.error || `Could not delete job (HTTP ${response.status}).`,
        )
    }

    return result as { deletedCount: number }
}

export async function getJobs(query = ""): Promise<ManagedJob[]> {
    const normalizedQuery = query.replace(/^\?/, "")
    const queryString = normalizedQuery ? `?${normalizedQuery}` : ""
    const response = await fetch(`${BASE_URL}/jobs${queryString}`, { cache: "no-store" })
    const result = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(
            result?.message || result?.error || `Could not fetch jobs (HTTP ${response.status}).`,
        )
    }

    if (Array.isArray(result)) return result as ManagedJob[]
    if (result && Array.isArray(result.jobs)) return result.jobs as ManagedJob[]
    throw new Error("The jobs API returned an unexpected response.")
}

export async function getJobById(id: string): Promise<ManagedJob> {
    const jobs = await getJobs()
    const job = jobs.find((item) => String(item._id) === id)

    if (!job) throw new Error(`Job ${id} was not found.`)
    return job
}

export async function getJobsById(id: string): Promise<ManagedJob> {
    return getJobById(id)
}

export async function getJob(id: string): Promise<ManagedJob> {
    return getJobById(id)
}


