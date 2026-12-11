import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Save } from "lucide-react"

import { getJob } from "@/lib/actions/jobs"
import type { ManagedJob } from "@/lib/api/jobs"

function EditField({
  label,
  value,
  multiline = false,
}: {
  label: string
  value: string
  multiline?: boolean
}) {
  const className =
    "mt-2 w-full rounded-xl border border-white/[0.08] bg-[#111113] px-3.5 py-3 text-sm text-white/75 outline-none"

  return (
    <label className="block text-sm text-white/55">
      {label}
      {multiline ? (
        <textarea className={`${className} min-h-32 resize-y`} defaultValue={value} />
      ) : (
        <input className={className} defaultValue={value} />
      )}
    </label>
  )
}

export default async function EditRecruiterJobPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  let job: ManagedJob

  try {
    job = await getJob(id)
  } catch {
    notFound()
  }

  return (
    <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <Link
          href={`/dashboard/recruiter/jobs/${id}`}
          className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to job details
        </Link>
        <header className="mt-6 flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">Recruiter workspace</p>
            <h1 className="mt-2 text-3xl font-medium">Edit job listing</h1>
            <p className="mt-2 text-sm text-white/50">Review the current listing details for {job.title}.</p>
          </div>
          <button
            type="button"
            disabled
            title="Saving job edits is not available yet"
            className="inline-flex h-10 cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#5c53fe]/50 px-4 text-sm font-medium text-white/65"
          >
            <Save className="size-4" /> Save changes
          </button>
        </header>

        <div className="mt-6 space-y-4">
          <section className="grid gap-4 rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:grid-cols-2 sm:p-6">
            <EditField label="Job title" value={job.title} />
            <EditField label="Company" value={job.company} />
            <EditField label="Category" value={job.category} />
            <EditField label="Job type" value={job.jobType} />
            <EditField label="Location" value={job.isRemote ? `Remote · ${job.location}` : job.location} />
            <EditField label="Application deadline" value={job.deadline} />
            <EditField label="Minimum salary" value={job.minSalary} />
            <EditField label="Maximum salary" value={job.maxSalary} />
            <EditField label="Salary frequency" value={job.frequency} />
          </section>
          <section className="grid gap-4 rounded-2xl border border-white/[0.07] bg-[#171719] p-5 sm:p-6">
            <EditField label="Responsibilities" value={job.responsibilities} multiline />
            <EditField label="Requirements" value={job.requirements} multiline />
          </section>
          <p className="text-xs text-white/35">Editing controls are shown in preview mode. Saving changes is not available yet.</p>
        </div>
      </div>
    </main>
  )
}
