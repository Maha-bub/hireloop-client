"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  ArrowDownUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Pencil,
  MapPin,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react"
import { toast } from "react-hot-toast"

import { Input } from "@/components/ui/input"
import { deleteJob, getJobs, updateJob, type ManagedJob, type JobStatus } from "@/lib/api/jobs"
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
        setLoadError(error instanceof Error ? error.message : "Could not load jobs.")
      })
      .finally(() => setLoading(false))
  }, [])

  const visibleJobs = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return jobs.filter((job) => {
      const matchesFilter = filter === "All jobs" || job.status === filter
      const matchesSearch =
        !normalizedSearch ||
        `${job.title} ${job.category} ${job.company} ${job.location}`
          .toLowerCase()
          .includes(normalizedSearch)
      return matchesFilter && matchesSearch
    })
  }, [filter, jobs, search])

  async function toggleJobStatus(job: ManagedJob) {
    const status = job.status === "Active" ? "Closed" : "Active"
    try {
      const updated = await updateJob(job._id, { status })
      setJobs((currentJobs) => currentJobs.map((item) => item._id === job._id ? { ...item, ...updated, status } : item))
      toast.success(`Job ${status.toLowerCase()}.`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update job.")
    }
  }

  async function handleDelete(job: ManagedJob) {
    try {
      await deleteJob(job._id);

      setJobs((currentJobs) =>
        currentJobs.filter((item) => item._id !== job._id)
      );

      toast.success("Job deleted.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not delete job."
      );
    }
  }

  async function handleEdit(job: ManagedJob) {
    const title = window.prompt("Edit job title", job.title)?.trim()
    if (!title || title === job.title) return
    try {
      const updated = await updateJob(job._id, { title })
      setJobs((currentJobs) => currentJobs.map((item) => item._id === job._id ? { ...item, ...updated, title } : item))
      toast.success("Job title updated.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update job.")
    }
  }

  const activeCount = jobs.filter((job) => job.status === "Active").length
  const applicantCount = jobs.reduce((total, job) => total + job.applicants, 0)

  return (
    <main className="min-h-svh bg-[#131314] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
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

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:max-w-[600px]">
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <BriefcaseBusiness className="size-5" />
            </span>
            <div>
              <p className="text-xs text-white/45">Active listings</p>
              <p className="mt-0.5 text-xl font-semibold">{activeCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#171719] p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <Users className="size-5" />
            </span>
            <div>
              <p className="text-xs text-white/45">Total applicants</p>
              <p className="mt-0.5 text-xl font-semibold">{applicantCount}</p>
            </div>
          </div>
        </section>

        <section className="mt-7 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#171719]">
          <div className="flex flex-col gap-4 border-b border-white/[0.07] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Filter jobs">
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
                    className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${selected ? "bg-white/[0.08] text-white" : "text-white/45 hover:bg-white/[0.04] hover:text-white/75"}`}
                  >
                    {item}
                    <span className="text-xs text-white/35">{count}</span>
                  </button>
                )
              })}
            </div>
            <label className="relative block w-full lg:max-w-[260px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search job posts"
                aria-label="Search job posts"
                className="h-10 rounded-xl border-white/[0.08] bg-[#111113] pl-9 text-sm text-white placeholder:text-white/35 focus-visible:ring-[#5c53fe]/60"
              />
            </label>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-white/[0.02] text-[11px] tracking-[0.12em] text-white/35 uppercase">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Job post</th>
                  <th className="px-4 py-3.5 font-medium">Status</th>
                  <th className="px-4 py-3.5 font-medium">Applicants</th>
                  <th className="px-4 py-3.5 font-medium">Salary range</th>
                  <th className="px-4 py-3.5 font-medium">Posted</th>
                  <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {visibleJobs.map((job) => (
                  <tr key={job._id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <p className="font-medium text-white">{job.title}</p>
                      <JobDetails job={job} />
                    </td>
                    <td className="px-4 py-4"><StatusPill status={job.status} /></td>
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
                      <span className="mt-1 block text-xs text-white/35">{job.frequency}</span>
                    </td>
                    <td className="px-4 py-4 text-sm text-white/55">{job.posted}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => void toggleJobStatus(job)}
                          disabled={job.status === "Draft"}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/65 transition-colors hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                          aria-label={`${job.status === "Active" ? "Close" : "Reopen"} ${job.title}`}
                        >
                          <ArrowDownUp className="size-3.5" />
                          {job.status === "Active" ? "Close" : "Reopen"}
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleEdit(job)}
                          className="inline-flex size-8 items-center justify-center rounded-lg text-white/55 hover:bg-white/[0.07] hover:text-white"
                          aria-label={`Edit ${job.title}`}
                          title="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>

                        <DeleteJobDialog
                          handleDelete={handleDelete}
                          job={job}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visibleJobs.length === 0 && <EmptyState />}
          </div>

          <div className="divide-y divide-white/[0.06] md:hidden">
            {visibleJobs.map((job) => (
              <article key={job._id} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-medium text-white">{job.title}</h2>
                    <JobDetails job={job} />
                  </div>
                  <StatusPill status={job.status} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white/[0.03] p-3">
                  <div>
                    <p className="text-[11px] text-white/35">Applicants</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/75">
                      <Users className="size-3.5 text-white/40" /> {job.applicants}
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
                      <CalendarDays className="size-3.5" /> {job.posted}
                    </p>
                  </div>
                  <div className="flex items-end justify-end">
                    <button
                      type="button"
                      onClick={() => void toggleJobStatus(job)}
                      disabled={job.status === "Draft"}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-white/65 hover:bg-white/[0.07] hover:text-white disabled:opacity-35"
                    >
                      <ArrowDownUp className="size-3.5" />
                      {job.status === "Active" ? "Close job" : "Reopen job"}
                    </button>
                    <button type="button" onClick={() => void handleEdit(job)} className="inline-flex size-8 items-center justify-center rounded-lg text-white/55 hover:bg-white/[0.07] hover:text-white" aria-label={`Edit ${job.title}`} title="Edit">
                      <Pencil className="size-4" />
                    </button>
                    <button type="button" onClick={() => void handleDelete(job)} className="inline-flex size-8 items-center justify-center rounded-lg text-red-300/70 hover:bg-red-400/10 hover:text-red-200" aria-label={`Delete ${job.title}`} title="Delete">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {visibleJobs.length === 0 && <EmptyState />}
          </div>

          <footer className="flex flex-col gap-2 border-t border-white/[0.07] px-4 py-3 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>Showing {visibleJobs.length} of {jobs.length} job posts</span>
            <Link href="/dashboard/recruiter/jobs/new" className="inline-flex items-center gap-1 text-[#aaa5ff] hover:text-white">
              Create another listing <ArrowUpRight className="size-3.5" />
            </Link>
          </footer>
        </section>
        {loading && <p className="mt-3 text-sm text-white/45">Loading jobs…</p>}
        {!loading && loadError && <p role="alert" className="mt-3 text-sm text-red-300">{loadError}</p>}
      </div>
    </main>
  )
}

function EmptyState() {
  return (
    <div className="px-5 py-14 text-center">
      <BriefcaseBusiness className="mx-auto size-8 text-white/25" />
      <p className="mt-3 text-sm font-medium text-white/75">No job posts found</p>
      <p className="mt-1 text-xs text-white/40">Try a different search or status filter.</p>
    </div>
  )
}
