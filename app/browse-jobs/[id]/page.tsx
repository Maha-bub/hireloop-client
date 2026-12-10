import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
} from "lucide-react"
import { getJobById, getJobs } from "@/lib/actions/jobs"
import type { ManagedJob } from "@/lib/api/jobs"
import { ApplyJobButton } from "../_components/apply-job-button"

function formatSalary(job: ManagedJob) {
  if (!job.minSalary && !job.maxSalary) return "Salary not specified"

  const minimum = job.minSalary
    ? `$${Number(job.minSalary).toLocaleString()}`
    : "Negotiable"
  const maximum = job.maxSalary
    ? `$${Number(job.maxSalary).toLocaleString()}`
    : "Negotiable"

  return `${minimum} – ${maximum}${job.frequency ? ` ${job.frequency}` : ""}`
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof BriefcaseBusiness
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#aaa5ff]">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-white/40">{label}</p>
        <p className="mt-1 text-sm text-white/85">{value || "Not specified"}</p>
      </div>
    </div>
  )
}

function ContentSection({
  title,
  content,
  emptyMessage,
}: {
  title: string
  content: string
  emptyMessage: string
}) {
  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:p-7">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/60">
        {content || emptyMessage}
      </p>
    </section>
  )
}

export default async function BrowseJobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  let job: ManagedJob

  try {
    job = await getJobById(id)
  } catch {
    notFound()
  }

  let similarJobs: ManagedJob[] = []

  try {
    similarJobs = (await getJobs())
      .filter((item) => item._id !== job._id && item.category === job.category)
      .slice(0, 3)
  } catch {
    // Similar job suggestions are optional; keep the job detail available.
  }

  const initials = job.company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")

  const statusStyles =
    job.status === "Active"
      ? "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20"
      : job.status === "Draft"
        ? "bg-amber-300/10 text-amber-200 ring-amber-300/20"
        : "bg-white/[0.06] text-white/55 ring-white/10"

  return (
    <main className="min-h-svh bg-[#111113] px-4 py-7 text-white sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/browse-jobs"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to jobs
        </Link>

        <header className="relative mt-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171719] p-5 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -top-32 right-0 size-80 rounded-full bg-[#5c53fe]/10 blur-3xl" />
          <div className="relative">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-lg font-semibold text-[#c3c0ff] sm:size-16">
                  {initials || <Building2 className="size-6" />}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-[#aaa5ff]">{job.category}</span>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] ring-1 ring-inset ${statusStyles}`}>
                      {job.status}
                    </span>
                  </div>
                  <h1 className="mt-2 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                    {job.title}
                  </h1>
                  <p className="mt-2 text-sm text-white/55">{job.company}</p>
                </div>
              </div>

              <ApplyJobButton job={job} />
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/[0.07] pt-5 text-sm text-white/55">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-white/35" />
                {job.isRemote ? "Remote" : job.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness className="size-4 text-white/35" /> {job.jobType}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="size-4 text-white/35" /> {job.applicants} applicants
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="size-4 text-white/35" /> Posted {job.posted || "recently"}
              </span>
            </div>
          </div>
        </header>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-5">
            <ContentSection
              title="Responsibilities"
              content={job.responsibilities}
              emptyMessage="Responsibilities have not been provided yet."
            />
            <ContentSection
              title="Qualifications and requirements"
              content={job.requirements}
              emptyMessage="Requirements have not been provided yet."
            />

            <section className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
                  <Building2 className="size-5" />
                </span>
                <div>
                  <h2 className="font-semibold">About the company</h2>
                  <p className="mt-1 text-sm text-white/50">{job.company}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/55">
                Hiring for {job.category} roles in {job.isRemote ? "a remote-friendly workplace" : job.location || "their location"}.
              </p>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-6">
            <section className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5">
              <h2 className="text-sm font-semibold">Job overview</h2>
              <div className="mt-5 space-y-5">
                <DetailRow icon={BriefcaseBusiness} label="Job type" value={job.jobType} />
                <DetailRow icon={MapPin} label="Location" value={job.isRemote ? `Remote${job.location ? ` · ${job.location}` : ""}` : job.location} />
                <DetailRow icon={Building2} label="Salary range" value={formatSalary(job)} />
                <DetailRow icon={CalendarDays} label="Apply before" value={job.deadline || "No deadline set"} />
                <DetailRow icon={Users} label="Applicants" value={String(job.applicants)} />
              </div>
            </section>

            <section className="rounded-2xl border border-[#5c53fe]/20 bg-[#5c53fe]/[0.06] p-5">
              {job.status === "Active" && (
                <>
                  <h2 className="text-sm font-semibold">Ready to apply?</h2>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    Sign in to continue with your application for this role.
                  </p>
                  <div className="mt-4">
                    <ApplyJobButton fullWidth job={job} />
                  </div>
                </>
              )}
              {job.status !== "Active" && (
                <>
                  <h2 className="text-sm font-semibold">Applications closed</h2>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    This job is not accepting applications right now.
                  </p>
                </>
              )}
            </section>
          </aside>
        </div>

        {similarJobs.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#9b94ff] uppercase">Keep exploring</p>
                <h2 className="mt-2 text-xl font-semibold">Similar opportunities</h2>
              </div>
              <Link href="/browse-jobs" className="text-sm text-[#aaa5ff] hover:text-white">
                Browse all
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {similarJobs.map((similarJob) => (
                <Link
                  key={similarJob._id}
                  href={`/browse-jobs/${similarJob._id}`}
                  className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 transition-colors hover:border-white/15"
                >
                  <p className="text-xs text-[#aaa5ff]">{similarJob.category}</p>
                  <h3 className="mt-2 font-medium">{similarJob.title}</h3>
                  <p className="mt-1 text-sm text-white/50">{similarJob.company}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs text-white/45">
                    View details <ArrowUpRight className="size-3.5" />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
