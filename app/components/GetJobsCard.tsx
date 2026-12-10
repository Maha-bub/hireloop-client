import Link from "next/link"
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Users,
} from "lucide-react"

import type { JobStatus, ManagedJob } from "@/lib/api/jobs"

const statusStyles: Record<JobStatus, string> = {
  Active: "bg-emerald-400/10 text-emerald-300",
  Closed: "bg-white/[0.07] text-white/55",
  Draft: "bg-amber-300/10 text-amber-200",
}

export default function GetJobsCard({ job }: { job: ManagedJob }) {
  return (
    <article className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 transition-colors hover:border-white/15 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-white">
              <Link
                href={`/browse-jobs/${encodeURIComponent(job._id)}`}
                className="hover:text-[#aaa5ff]"
              >
                {job.title}
              </Link>
            </h2>
            <span className={`rounded-full px-2.5 py-1 text-xs ${statusStyles[job.status]}`}>
              {job.status}
            </span>
          </div>

          <p className="mt-1 flex items-center gap-2 text-sm text-white/55">
            <Building2 className="size-4" /> {job.company}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/45">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {job.isRemote ? "Remote" : job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BriefcaseBusiness className="size-3.5" /> {job.jobType}
            </span>
            <span>{job.category}</span>
          </div>
        </div>

        <div className="shrink-0 sm:text-right">
          <p className="text-sm font-medium text-white/80">
            {job.minSalary && job.maxSalary
              ? `$${Number(job.minSalary).toLocaleString()}–$${Number(job.maxSalary).toLocaleString()}`
              : "Salary not specified"}
          </p>
          {job.frequency && (
            <p className="mt-1 text-xs text-white/40">{job.frequency}</p>
          )}
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/40">
            <Users className="size-3.5" /> {job.applicants} applicants
          </p>
        </div>
      </div>
    </article>
  )
}
