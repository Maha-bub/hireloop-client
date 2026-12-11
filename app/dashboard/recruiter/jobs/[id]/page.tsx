import Link from "next/link"
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Pencil,
  Users,
} from "lucide-react"
import { getJob } from "@/lib/actions/jobs";
import type { ManagedJob } from "@/lib/api/jobs"



function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
      <p className="text-xs text-white/40">{label}</p>
      <p className="mt-2 text-sm text-white/85">{value || "Not specified"}</p>
    </div>
  )
}

export default async function RecruiterJobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  let job: ManagedJob | null = null
  let loadError = ""

  try {
    job = await getJob(id)
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Could not load this job."
  }

  if (!job) {
    return (
      <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <Link
            href="/dashboard/recruiter/jobs"
            className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white"
          >
            <ArrowLeft className="size-4" /> Back to jobs
          </Link>
          <section className="mt-6 rounded-2xl border border-white/[0.07] bg-[#171719] p-6">
            <h1 className="text-xl font-semibold">Job details unavailable</h1>
            <p role="alert" className="mt-2 text-sm text-red-300">{loadError}</p>
          </section>
        </div>
      </main>
    )
  }

  const salary =
    job.minSalary && job.maxSalary
      ? `$${Number(job.minSalary).toLocaleString()}–$${Number(job.maxSalary).toLocaleString()} ${job.frequency}`
      : "Not specified"

  return (
    <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          href="/dashboard/recruiter/jobs"
          className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to jobs
        </Link>

        <header className="mt-6 flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#aaa5ff]">
              <span>{job.category}</span>
              <span className="text-white/25">•</span>
              <span>{job.status}</span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{job.title}</h1>
            <p className="mt-2 text-sm text-white/55">{job.company}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/55">
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="size-4" />{job.jobType}</span>
              <span className="inline-flex items-center gap-2"><MapPin className="size-4" />{job.isRemote ? "Remote" : job.location}</span>
              <span className="inline-flex items-center gap-2"><Users className="size-4" />{job.applicants} applicants</span>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#5c53fe] px-4 text-sm font-medium text-white hover:bg-[#5c53fe]/90"
            >
              Apply Now
            </button>
            <Link
              href={`/dashboard/recruiter/jobs/${job._id}/edit`}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium hover:bg-white/[0.08]"
            >
              <Pencil className="size-4" /> Edit job
            </Link>
          </div>
        </header>

        <section className="mt-5 grid gap-5 lg:grid-cols-[1fr_300px]">
          <div className="space-y-5">
            <article className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:p-6">
              <h2 className="font-medium">Responsibilities</h2>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/65">{job.responsibilities || "No responsibilities provided."}</p>
            </article>
            <article className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:p-6">
              <h2 className="font-medium">Requirements</h2>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/65">{job.requirements || "No requirements provided."}</p>
            </article>
          </div>

          <aside className="space-y-3">
            <Detail label="Salary range" value={salary} />
            <Detail label="Location" value={job.isRemote ? `Remote · ${job.location || "Location flexible"}` : job.location} />
            <Detail label="Job type" value={job.jobType} />
            <Detail label="Posted" value={job.posted} />
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-xs text-white/40">Application deadline</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/85">
                <CalendarDays className="size-4 text-white/45" />{job.deadline || "No deadline set"}
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  )
}
