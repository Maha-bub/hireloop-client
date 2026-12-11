"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  BriefcaseBusiness,
  CalendarDays,
  Search,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { getApplications } from "@/lib/actions/applications"
import type {
  ApplicationStatus,
  JobApplication,
} from "@/lib/api/applications"

const filters = [
  "All applications",
  "Applied",
  "Under Review",
  "Shortlisted",
  "Offered",
  "Rejected",
] as const

type ApplicationFilter = (typeof filters)[number]

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-blue-400/10 text-blue-200 ring-blue-400/20",
  "Under Review": "bg-amber-300/10 text-amber-200 ring-amber-300/20",
  Shortlisted: "bg-violet-400/10 text-violet-200 ring-violet-400/20",
  Rejected: "bg-rose-400/10 text-rose-200 ring-rose-400/20",
  Offered: "bg-emerald-400/10 text-emerald-200 ring-emerald-400/20",
}

function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

function formatDate(value: unknown) {
  const date = value instanceof Date ? value : new Date(String(value ?? ""))

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable"
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

export default function SeekerApplicationsPage() {
  const [filter, setFilter] = useState<ApplicationFilter>("All applications")
  const [search, setSearch] = useState("")
  const [applications, setApplications] = useState<JobApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    getApplications()
      .then((data) => {
        if (active) setApplications(data)
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Could not load applications.",
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const visibleApplications = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return applications.filter((application) => {
      const matchesFilter =
        filter === "All applications" || application.status === filter
      const matchesSearch =
        !normalizedSearch ||
        `${application.jobTitle} ${application.companyName}`
          .toLowerCase()
          .includes(normalizedSearch)

      return matchesFilter && matchesSearch
    })
  }, [applications, filter, search])

  return (
    <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-300">
        <header className="flex flex-col gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
              Seeker workspace
            </p>
            <h1 className="mt-2 text-[28px] leading-tight font-medium sm:text-[32px]">
              My applications
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/50">
              Keep up with your applications and where you are in each hiring
              process.
            </p>
          </div>

          <Link
            href="/browse-jobs"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-4 text-sm font-medium text-white transition-colors hover:bg-[#5c53fe]/90"
          >
            <BriefcaseBusiness className="size-4" />
            Find jobs
          </Link>
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:max-w-150">
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <BriefcaseBusiness className="size-5" />
            </span>
            <div>
              <p className="text-xs text-white/45">Total applications</p>
              <p className="mt-0.5 text-xl font-semibold">
                {applications.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200">
              <CalendarDays className="size-5" />
            </span>
            <div>
              <p className="text-xs text-white/45">In progress</p>
              <p className="mt-0.5 text-xl font-semibold">
                {
                  applications.filter((application) =>
                    ["Applied", "Under Review", "Shortlisted"].includes(
                      application.status,
                    ),
                  ).length
                }
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Application tracker</h2>
              <p className="mt-1 text-sm text-white/45">
                Your recent job applications and their current status.
              </p>
            </div>
            <label className="relative block w-full lg:max-w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search jobs or companies"
                className="h-10 rounded-xl border-white/10 bg-[#171719] pl-9 text-white placeholder:text-white/35"
                aria-label="Search applications"
              />
            </label>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                  filter === item
                    ? "bg-[#5c53fe] text-white"
                    : "border border-white/[0.08] bg-white/[0.03] text-white/55 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#171719]">
            <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(120px,1fr)_minmax(130px,0.8fr)_minmax(130px,0.8fr)] gap-4 border-b border-white/[0.07] px-5 py-3 text-[11px] font-medium tracking-wide text-white/40 uppercase md:grid">
              <span>Job title</span>
              <span>Company</span>
              <span>Date applied</span>
              <span>Status</span>
            </div>

            {loading ? (
              <p className="px-5 py-14 text-center text-sm text-white/50">
                Loading applications...
              </p>
            ) : error ? (
              <p role="alert" className="px-5 py-14 text-center text-sm text-rose-200">
                {error}
              </p>
            ) : visibleApplications.length ? (
              <div className="divide-y divide-white/[0.06]">
                {visibleApplications.map((application) => (
                  <article
                    key={application.jobId}
                    className="grid gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02] sm:px-5 md:grid-cols-[minmax(0,1.5fr)_minmax(120px,1fr)_minmax(130px,0.8fr)_minmax(130px,0.8fr)] md:items-center md:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {application.jobTitle}
                      </p>
                      <p className="mt-1 text-xs text-white/40 md:hidden">
                        {application.companyName}
                      </p>
                    </div>
                    <span className="hidden truncate text-sm text-white/65 md:block">
                      {application.companyName}
                    </span>
                    <span className="text-xs text-white/50">
                      <span className="mr-2 text-white/35 md:hidden">
                        Applied
                      </span>
                      {formatDate(application.dateApplied)}
                    </span>
                    <StatusBadge status={application.status} />
                  </article>
                ))}
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <p className="text-sm font-medium text-white/75">
                  No applications found
                </p>
                <p className="mt-1 text-sm text-white/40">
                  Try another search or status filter.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
