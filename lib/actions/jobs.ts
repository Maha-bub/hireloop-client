'use server'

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
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'

export default async function CreateJobs(data: JobFormEntries) {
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
