
"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Plus,
  Search,
  Users,
  UserPen,
  Eye,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { getJobs } from "@/lib/actions/jobs"
import type { ManagedJob, JobStatus } from "@/lib/api/jobs"
import { DeleteJobDialog } from "@/app/components/DeleteJobDialog"



const filters = ["All jobs", "Active", "Closed", "Draft"] as const
type JobFilter = (typeof filters)[number]

function StatusPill({ status }: { status: JobStatus }) {
  const styles: Record<JobStatus, string> = {
    Active: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
    Closed: "bg-white/[0.06] text-white/55 ring-white/10",
    Draft: "bg-amber-300/10 text-amber-200 ring-amber-300/20",
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

function JobDetails({ job }: { job: ManagedJob }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45">
      <span>{job.category}</span>
      <span className="hidden size-1 rounded-full bg-white/25 sm:block" />
      <span>{job.jobType}</span>
      <span className="hidden size-1 rounded-full bg-white/25 sm:block" />
      <span className="inline-flex items-center gap-1">
        <MapPin className="size-3" />
        {job.isRemote ? "Remote" : job.location}
      </span>
    </div>
  )
}

export default function RecruiterJobsPage() {
  const [jobs, setJobs] = useState<ManagedJob[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")
  const [filter, setFilter] = useState<JobFilter>("All jobs")
  const [search, setSearch] = useState("")

  useEffect(() => {
    getJobs()
      .then(setJobs)
      .catch((error: unknown) => {
        setLoadError(
          error instanceof Error
            ? error.message
            : "Could not load jobs."
        )
      })
      .finally(() => setLoading(false))
  }, [])

  const visibleJobs = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return jobs.filter((job) => {
      const matchesFilter =
        filter === "All jobs" || job.status === filter

      const matchesSearch =
        !normalizedSearch ||
        `${job.title} ${job.category} ${job.company} ${job.location}`
          .toLowerCase()
          .includes(normalizedSearch)

      return matchesFilter && matchesSearch
    })
  }, [filter, jobs, search])

  const activeCount = jobs.filter(
    (job) => job.status === "Active"
  ).length

  const applicantCount = jobs.reduce(
    (total, job) => total + job.applicants,
    0
  )

  return (
    <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-300">

        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
              Recruiter workspace
            </p>

            <h1 className="mt-2 text-[28px] leading-tight font-medium sm:text-[32px]">
              Manage jobs
            </h1>

            <p className="mt-2 max-w-xl text-sm text-white/50">
              Keep track of your listings, applicants, and hiring progress.
            </p>
          </div>

          <Link
            href="/dashboard/recruiter/jobs/new"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-4 text-sm font-medium text-white transition-colors hover:bg-[#5c53fe]/90"
          >
            <Plus className="size-4" />
            Post a job
          </Link>
        </header>

        {/* Statistics */}
        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:max-w-150">
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <BriefcaseBusiness className="size-5" />
            </span>

            <div>
              <p className="text-xs text-white/45">Active listings</p>
              <p className="mt-0.5 text-xl font-semibold">
                {activeCount}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <Users className="size-5" />
            </span>

            <div>
              <p className="text-xs text-white/45">Total applicants</p>
              <p className="mt-0.5 text-xl font-semibold">
                {applicantCount}
              </p>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#171719]">

          {/* Filters and Search */}
          <div className="flex flex-col gap-4 border-b border-white/[0.07] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex gap-1 overflow-x-auto"
              role="tablist"
              aria-label="Filter jobs"
            >
              {filters.map((item) => {
                const selected = filter === item

                const count =
                  item === "All jobs"
                    ? jobs.length
                    : jobs.filter((job) => job.status === item).length

                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${selected
                      ? "bg-white/8 text-white"
                      : "text-white/45 hover:bg-white/4 hover:text-white/75"
                      }`}
                  >
                    {item}
                    <span className="text-xs text-white/35">
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <label className="relative block w-full lg:max-w-65">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35" />

              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search job posts"
                aria-label="Search job posts"
                className="h-10 rounded-xl border-white/8 bg-[#111113] pl-9 text-sm text-white placeholder:text-white/35 focus-visible:ring-[#5c53fe]/60"
              />
            </label>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-212.5 text-left">
              <thead className="bg-white/2 text-[11px] tracking-[0.12em] text-white/35 uppercase">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Job post</th>
                  <th className="px-4 py-3.5 font-medium">Status</th>
                  <th className="px-4 py-3.5 font-medium">Applicants</th>
                  <th className="px-4 py-3.5 font-medium">Salary range</th>
                  <th className="px-4 py-3.5 font-medium">Posted</th>
                  <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/6">
                {visibleJobs.map((job) => (
                  <tr
                    key={job._id}
                    className="transition-colors hover:bg-white/2"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-white">{job.title}</p>
                      <JobDetails job={job} />
                    </td>

                    <td className="px-4 py-4">
                      <StatusPill status={job.status} />
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-2 text-sm text-white/75">
                        <Users className="size-4 text-white/35" />
                        {job.applicants}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-white/65">
                      {job.minSalary && job.maxSalary
                        ? `$${Number(job.minSalary).toLocaleString()}–$${Number(job.maxSalary).toLocaleString()}`
                        : "Not specified"}

                      <span className="mt-1 block text-xs text-white/35">
                        {job.frequency}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-white/55">
                      {job.posted}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/dashboard/recruiter/jobs/${job._id}`}
                          aria-label={`View ${job.title}`}
                          className="inline-flex size-9 items-center justify-center rounded-lg text-white/60 hover:bg-white/8 hover:text-white"
                        >
                          <Eye className="size-4" />
                        </Link>
                        <Link
                          href={`/dashboard/recruiter/jobs/${job._id}/edit`}
                          aria-label={`Edit ${job.title}`}
                          className="inline-flex size-9 items-center justify-center rounded-lg text-white/60 hover:bg-white/8 hover:text-white"
                        >
                          <UserPen className="size-4" />
                        </Link>
                        <DeleteJobDialog job={job} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {visibleJobs.length === 0 && <EmptyState />}
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-white/6 md:hidden">
            {visibleJobs.map((job) => (
              <article key={job._id} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-medium text-white">
                      {job.title}
                    </h2>
                    <JobDetails job={job} />
                  </div>

                  <StatusPill status={job.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white/3 p-3">
                  <div>
                    <p className="text-[11px] text-white/35">Applicants</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/75">
                      <Users className="size-3.5 text-white/40" />
                      {job.applicants}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-white/35">Salary range</p>
                    <p className="mt-1 text-sm text-white/75">
                      {job.minSalary && job.maxSalary
                        ? `$${Number(job.minSalary).toLocaleString()}–$${Number(job.maxSalary).toLocaleString()}`
                        : "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-white/35">Posted</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/60">
                      <CalendarDays className="size-3.5" />
                      {job.posted}
                    </p>
                  </div>

                  <div className="flex items-end justify-end gap-1">
                    <Link
                      href={`/dashboard/recruiter/jobs/${job._id}`}
                      aria-label={`View ${job.title}`}
                      className="inline-flex size-9 items-center justify-center rounded-lg text-white/60 hover:bg-white/8 hover:text-white"
                    >
                      <Eye className="size-4" />
                    </Link>
                    <Link
                      href={`/dashboard/recruiter/jobs/${job._id}/edit`}
                      aria-label={`Edit ${job.title}`}
                      className="inline-flex size-9 items-center justify-center rounded-lg text-white/60 hover:bg-white/8 hover:text-white"
                    >
                      <UserPen className="size-4" />
                    </Link>
                    <DeleteJobDialog job={job} />
                  </div>
                </div>
              </article>
            ))}

            {visibleJobs.length === 0 && <EmptyState />}
          </div>

          {/* Footer */}
          <footer className="flex flex-col gap-2 border-t border-white/[0.07] px-4 py-3 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>
              Showing {visibleJobs.length} of {jobs.length} job posts
            </span>

            <Link
              href="/dashboard/recruiter/jobs/new"
              className="inline-flex items-center gap-1 text-[#aaa5ff] hover:text-white"
            >
              Create another listing
              <ArrowUpRight className="size-3.5" />
            </Link>
          </footer>
        </section>

        {/* Loading and Error */}
        {loading && (
          <p className="mt-3 text-sm text-white/45">
            Loading jobs…
          </p>
        )}

        {!loading && loadError && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {loadError}
          </p>
        )}
      </div>
    </main>
  )
}

function EmptyState() {
  return (
    <div className="px-5 py-14 text-center">
      <BriefcaseBusiness className="mx-auto size-8 text-white/25" />

      <p className="mt-3 text-sm font-medium text-white/75">
        No job posts found
      </p>

      <p className="mt-1 text-xs text-white/40">
        Try a different search or status filter.
      </p>
    </div>
  )
}
