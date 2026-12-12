"use server"

import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import type { JobApplication, NewJobApplication } from "@/lib/api/applications"
import { getDashboardRole } from "@/lib/dashboard"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export async function getApplicationsCount(
  query: string,
): Promise<{ count: number }> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("Sign in to view your applications.")
  }

  if (getDashboardRole(session.user.role) !== "seeker") {
    throw new Error("Only job seekers can view their applications.")
  }

  const params = new URLSearchParams(query.replace(/^\?/, ""))
  params.set("userId", session.user.id)

  let response: Response
  try {
    response = await fetch(
      `${BASE_URL}/applications/count?${params.toString()}`,
      { cache: "no-store" },
    )
  } catch {
    throw new Error(
      `Could not reach the applications API at ${BASE_URL}. Check that the API is running and NEXT_PUBLIC_API_BASE_URL is correct.`,
    )
  }

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      result?.message ||
        result?.error ||
        `Could not fetch application count (HTTP ${response.status}).`,
    )
  }

  if (typeof result?.count !== "number") {
    throw new Error("The applications API returned an unexpected response.")
  }

  return { count: result.count }
}

export async function getApplications(query = ""): Promise<JobApplication[]> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("Sign in to view your applications.")
  }

  if (getDashboardRole(session.user.role) !== "seeker") {
    throw new Error("Only job seekers can view their applications.")
  }

  const params = new URLSearchParams(query.replace(/^\?/, ""))
  params.set("userId", session.user.id)
  const queryString = params.toString()
  let response: Response
  try {
    response = await fetch(
      `${BASE_URL}/applications${queryString ? `?${queryString}` : ""}`,
      { cache: "no-store" },
    )
  } catch {
    throw new Error(
      `Could not reach the applications API at ${BASE_URL}. Check that the API is running and NEXT_PUBLIC_API_BASE_URL is correct.`,
    )
  }
  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      result?.message ||
        result?.error ||
        `Could not fetch applications (HTTP ${response.status}).`,
    )
  }

  if (Array.isArray(result)) return result as JobApplication[]
  if (result && Array.isArray(result.applications)) {
    return result.applications as JobApplication[]
  }
  throw new Error("The applications API returned an unexpected response.")
}

export async function applyToAJob(application: NewJobApplication) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("Sign in before applying to a job.")
  }

  if (getDashboardRole(session.user.role) !== "seeker") {
    throw new Error("Only job seekers can apply to jobs.")
  }

  const applicationFields = [
    application.jobId,
    application.jobTitle,
    application.companyName,
    application.location,
    application.jobType,
    application.requirements,
    application.responsibilities,
  ]
  if (
    applicationFields.some(
      (value) => typeof value !== "string" || !value.trim(),
    )
  ) {
    throw new Error("Job details are incomplete. Refresh the page and try again.")
  }

  const record = {
    jobId: application.jobId.trim(),
    userId: session.user.id,
    applicantName: session.user.name,
    email: session.user.email,
    jobTitle: application.jobTitle.trim(),
    companyName: application.companyName.trim(),
    location: application.location,
    jobType: application.jobType,
    requirements: application.requirements,
    responsibilities: application.responsibilities,
    dateApplied: new Date().toISOString(),
    status: "Applied" as const,
  }

  let response: Response
  try {
    response = await fetch(`${BASE_URL}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      cache: "no-store",
    })
  } catch {
    throw new Error(
      `Could not reach the applications API at ${BASE_URL}. Check that the API is running and NEXT_PUBLIC_API_BASE_URL is correct.`,
    )
  }

  const result = await response.json().catch(() => null)

  if (response.status === 409 || result?.alreadyApplied) {
    return { alreadyApplied: true }
  }

  if (!response.ok) {
    throw new Error(
      result?.message ||
        result?.error ||
        `Could not submit application (HTTP ${response.status}).`,
    )
  }

  return {
    insertedId:
      result?.insertedId?.toString?.() ||
      result?._id?.toString?.() ||
      result?.application?._id?.toString?.() ||
      "submitted",
  }
}
