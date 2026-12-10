"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { SlidersHorizontal } from "lucide-react"

type JobFilter = "category" | "jobType"

function FilterCheckboxGroup({
  label,
  name,
  options,
  selected,
}: {
  label: string
  name: JobFilter
  options: string[]
  selected: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const allLabel = label.endsWith("y")
    ? `All ${label.slice(0, -1).toLowerCase()}ies`
    : `All ${label.toLowerCase()}s`

  function handleChange(value: string, checked: boolean) {
    const params = new URLSearchParams(searchParams.toString())

    if (checked && value !== "all") params.set(name, value)
    else params.delete(name)

    const query = params.toString()
    router.push(query ? `/browse-jobs?${query}` : "/browse-jobs")
  }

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
              name={name}
              value={option}
              checked={selected === option}
              onChange={(event) => handleChange(option, event.currentTarget.checked)}
              className="size-4 accent-[#5c53fe]"
            />
            <span>{option === "all" ? allLabel : option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function JobFiltersPanel({
  categories,
  jobTypes,
  selectedCategory,
  selectedJobType,
}: {
  categories: string[]
  jobTypes: string[]
  selectedCategory: string
  selectedJobType: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function clearFilters() {
    const params = new URLSearchParams(searchParams.toString())
    params.delete("category")
    params.delete("jobType")

    const query = params.toString()
    router.push(query ? `/browse-jobs?${query}` : "/browse-jobs")
  }

  return (
    <aside className="h-fit rounded-2xl border border-white/[0.07] bg-[#171719] p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-medium">
          <SlidersHorizontal className="size-4 text-[#aaa5ff]" /> Filters
        </h2>
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs text-[#aaa5ff] hover:text-white"
        >
          Clear
        </button>
      </div>

      <div className="mt-5 space-y-5">
        <FilterCheckboxGroup
          label="Category"
          name="category"
          options={["all", ...categories]}
          selected={selectedCategory}
        />
        <FilterCheckboxGroup
          label="Job type"
          name="jobType"
          options={["all", ...jobTypes]}
          selected={selectedJobType}
        />
      </div>
    </aside>
  )
}
