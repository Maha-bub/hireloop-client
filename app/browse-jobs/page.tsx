import { BriefcaseBusiness } from "lucide-react"

import GetJobsCard from "@/app/components/GetJobsCard"
import { getJobs } from "@/lib/actions/jobs"
import type { ManagedJob } from "@/lib/api/jobs"

import { JobFiltersPanel } from "./_components/job-filters-panel"
import { JobSearchBar } from "./_components/job-search-bar"

type BrowseJobsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function getParam(value: string | string[] | undefined) {
  return typeof value === "string" ? value : ""
}

export default async function BrowseJobsPage({ searchParams }: BrowseJobsPageProps) {
  const params = await searchParams
  const searchQuery = getParam(params.search).trim()
  const selectedCategory = getParam(params.category) || "all"
  const selectedJobType = getParam(params.jobType) || "all"

  let jobs: ManagedJob[] = []
  let loadError = ""

  try {
    jobs = await getJobs()
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Could not load jobs."
  }

  const categories = [...new Set(jobs.map((job) => job.category).filter(Boolean))]
  const jobTypes = [...new Set(jobs.map((job) => job.jobType).filter(Boolean))]
  const normalizedSearch = searchQuery.toLowerCase()

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory =
      selectedCategory === "all" || job.category === selectedCategory
    const matchesJobType =
      selectedJobType === "all" || job.jobType === selectedJobType
    const matchesSearch =
      !normalizedSearch ||
      [
        job.title,
        job.company,
        job.category,
        job.jobType,
        job.location,
        job.responsibilities,
        job.requirements,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch)

    return matchesCategory && matchesJobType && matchesSearch
  })

  return (
    <main className="min-h-svh bg-[#131314] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-8">
          <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
            Find your next opportunity
          </p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Browse jobs</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
            Explore open roles and narrow the list by the details that matter to you.
          </p>
        </header>

        <JobSearchBar query={searchQuery} />

        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <JobFiltersPanel
            categories={categories}
            jobTypes={jobTypes}
            selectedCategory={selectedCategory}
            selectedJobType={selectedJobType}
          />

          <section aria-label="Job listings">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm text-white/55">{filteredJobs.length} jobs found</p>
            </div>

            {loadError && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300"
              >
                {loadError}
              </p>
            )}

            {!loadError && filteredJobs.length === 0 && (
              <div className="rounded-2xl border border-white/[0.07] bg-[#171719] px-5 py-14 text-center">
                <BriefcaseBusiness className="mx-auto size-8 text-white/25" />
                <h2 className="mt-3 text-sm font-medium text-white/75">
                  {searchQuery ? "No matching jobs" : "No jobs found"}
                </h2>
                <p className="mt-1 text-xs text-white/40">
                  Try another keyword or change your filters.
                </p>
              </div>
            )}

            <div className="space-y-3">
              {filteredJobs.map((job) => (
                <GetJobsCard key={job._id} job={job} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
