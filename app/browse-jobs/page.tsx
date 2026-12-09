
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    BriefcaseBusiness,
    Building2,
    MapPin,
    Search,
    SlidersHorizontal,
    Users,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getJobs } from "@/lib/actions/jobs";
import type { JobStatus, ManagedJob } from "@/lib/api/jobs";

// Status Badge
function StatusBadge({ status }: { status: JobStatus }) {
    const statusStyles: Record<JobStatus, string> = {
        Active: "bg-emerald-400/10 text-emerald-300",
        Closed: "bg-white/[0.07] text-white/55",
        Draft: "bg-amber-300/10 text-amber-200",
    };

    return (
        <span className={`rounded-full px-2.5 py-1 text-xs ${statusStyles[status]}`}>
            {status}
        </span>
    );
}

// A checkbox group that allows one selected option at a time.
function FilterCheckboxGroup({
    label,
    options,
    selected,
    onChange,
}: {
    label: string;
    options: string[];
    selected: string;
    onChange: (value: string) => void;
}) {
    const allLabel = label.endsWith("y")
        ? `All ${label.slice(0, -1).toLowerCase()}ies`
        : `All ${label.toLowerCase()}s`;

    return (
        <fieldset className="space-y-3">
            <legend className="text-xs font-medium text-white/55">{label}</legend>
            <div className="space-y-2">
                {options.map((option) => (
                    <label
                        key={option}
                        className="flex cursor-pointer items-center gap-2.5 text-sm text-white/70"
                    >
                        <input
                            type="checkbox"
                            checked={selected === option}
                            onChange={() => onChange(selected === option ? "all" : option)}
                            className="size-4 accent-[#5c53fe]"
                        />
                        <span>{option === "all" ? allLabel : option}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

// Main Component
export default function BrowseJobPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-svh bg-[#131314] px-4 py-8 text-white sm:px-6 lg:px-8">
                    <div className="mx-auto w-full max-w-7xl">Loading jobs…</div>
                </main>
            }
        >
            <BrowseJobsContent />
        </Suspense>
    );
}

function BrowseJobsContent() {
    const [jobs, setJobs] = useState<ManagedJob[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedJobType, setSelectedJobType] = useState("all");

    const router = useRouter();
    const searchParams = useSearchParams();
    const searchQuery = (searchParams.get("search") ?? "").trim();
    const normalizedSearch = searchQuery.toLowerCase();

    // Fetch Jobs
    useEffect(() => {
        let active = true;

        getJobs()
            .then((result) => {
                if (active) setJobs(result);
            })
            .catch((error: unknown) => {
                if (active) {
                    setLoadError(
                        error instanceof Error
                            ? error.message
                            : "Could not load jobs."
                    );
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    // Search Submit Handler
    function handleSearchSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const search = String(formData.get("searchField") ?? "").trim();
        const params = new URLSearchParams();

        if (search) params.set("search", search);

        const query = params.toString();
        router.push(query ? `/browse-jobs?${query}` : "/browse-jobs");
    }

    const filteredJobs = useMemo(() => {
        return jobs.filter((job) =>
            (selectedCategory === "all" || job.category === selectedCategory) &&
            (selectedJobType === "all" || job.jobType === selectedJobType) &&
            (!normalizedSearch ||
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
                    .includes(normalizedSearch))
        );
    }, [jobs, normalizedSearch, selectedCategory, selectedJobType]);

    // Dynamic Filter Options
    const categories = [
        "all",
        ...new Set(jobs.map((job) => job.category).filter(Boolean)),
    ];

    const jobTypes = [
        "all",
        ...new Set(jobs.map((job) => job.jobType).filter(Boolean)),
    ];

    return (
        <main className="min-h-svh bg-[#131314] px-4 py-8 text-white sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">

                {/* Header */}
                <header className="mb-8">
                    <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
                        Find your next opportunity
                    </p>

                    <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
                        Browse jobs
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
                        Explore open roles and narrow the list by the details that matter to you.
                    </p>
                </header>

                {/* Search */}
                <div className="mb-6 rounded-2xl border border-white/[0.07] bg-[#171719] p-3 sm:p-4">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <label className="relative block flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/35" />

                            <Input
                                type="search"
                                name="searchField"
                                key={searchQuery}
                                defaultValue={searchQuery}
                                placeholder="Search by job title, company, or keyword"
                                aria-label="Search jobs"
                                className="h-12 rounded-xl border-white/8 bg-[#111113] pl-10 text-sm text-white placeholder:text-white/35 focus-visible:ring-[#5c53fe]/60"
                            />
                        </label>

                        <Button
                            type="submit"
                            className="h-12 rounded-xl bg-[#5c53fe] px-7 text-white hover:bg-[#4b42e8]"
                        >
                            <Search className="size-4" />
                            Search
                        </Button>
                    </form>
                </div>

                {/* Main Content */}
                <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">

                    {/* Filters */}
                    <aside className="h-fit rounded-2xl border border-white/[0.07] bg-[#171719] p-5">

                        <div className="flex items-center justify-between">
                            <h2 className="flex items-center gap-2 font-medium">
                                <SlidersHorizontal className="size-4 text-[#aaa5ff]" />
                                Filters
                            </h2>
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedCategory("all");
                                    setSelectedJobType("all");
                                }}
                                className="text-xs text-[#aaa5ff] hover:text-white"
                            >
                                Clear
                            </button>
                        </div>

                        <div className="mt-5 space-y-5">

                            <FilterCheckboxGroup
                                label="Category"
                                options={categories}
                                selected={selectedCategory}
                                onChange={setSelectedCategory}
                            />

                            <FilterCheckboxGroup
                                label="Job type"
                                options={jobTypes}
                                selected={selectedJobType}
                                onChange={setSelectedJobType}
                            />

                        </div>
                    </aside>

                    {/* Job Listings */}
                    <section aria-label="Job listings">

                        <div className="mb-3 flex items-center justify-between gap-3">
                            <p className="text-sm text-white/55">
                                {loading
                                    ? "Loading listings…"
                                    : `${filteredJobs.length} jobs found`}
                            </p>
                        </div>

                        {/* Error */}
                        {loadError && (
                            <p
                                role="alert"
                                className="rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300"
                            >
                                {loadError}
                            </p>
                        )}

                        {/* Empty State */}
                        {!loading && !loadError && filteredJobs.length === 0 && (
                            <div className="rounded-2xl border border-white/[0.07] bg-[#171719] px-5 py-14 text-center">
                                <BriefcaseBusiness className="mx-auto size-8 text-white/25" />

                                <h2 className="mt-3 text-sm font-medium text-white/75">
                                    {searchQuery ? "No matching jobs" : "No jobs found"}
                                </h2>

                                <p className="mt-1 text-xs text-white/40">
                                    {searchQuery
                                        ? "Try another keyword or clear your search."
                                        : "No job listings are currently available."}
                                </p>
                            </div>
                        )}

                        {/* Job Cards */}
                        <div className="space-y-3">
                            {filteredJobs.map((job) => (
                                <article
                                    key={job._id}
                                    className="rounded-2xl border border-white/[0.07] bg-[#171719] p-5 transition-colors hover:border-white/15 sm:p-6"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h2 className="text-lg font-semibold text-white">
                                                    {job.title}
                                                </h2>

                                                <StatusBadge status={job.status} />
                                            </div>

                                            <p className="mt-1 flex items-center gap-2 text-sm text-white/55">
                                                <Building2 className="size-4" />
                                                {job.company}
                                            </p>

                                            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/45">

                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin className="size-3.5" />
                                                    {job.isRemote ? "Remote" : job.location}
                                                </span>

                                                <span className="inline-flex items-center gap-1.5">
                                                    <BriefcaseBusiness className="size-3.5" />
                                                    {job.jobType}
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
                                                <p className="mt-1 text-xs text-white/40">
                                                    {job.frequency}
                                                </p>
                                            )}

                                            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/40">
                                                <Users className="size-3.5" />
                                                {job.applicants} applicants
                                            </p>
                                        </div>

                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
