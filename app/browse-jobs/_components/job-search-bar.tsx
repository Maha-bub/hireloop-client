"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function JobSearchBar({ query }: { query: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const search = String(formData.get("searchField") ?? "").trim()
    const params = new URLSearchParams(searchParams.toString())

    if (search) params.set("search", search)
    else params.delete("search")

    const queryString = params.toString()
    router.push(queryString ? `/browse-jobs?${queryString}` : "/browse-jobs")
  }

  return (
    <div className="mb-6 rounded-2xl border border-white/[0.07] bg-[#171719] p-3 sm:p-4">
      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="relative block flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/35" />
          <Input
            key={query}
            type="search"
            name="searchField"
            defaultValue={query}
            placeholder="Search by job title, company, or keyword"
            aria-label="Search jobs"
            className="h-12 rounded-xl border-white/8 bg-[#111113] pl-10 text-sm text-white placeholder:text-white/35 focus-visible:ring-[#5c53fe]/60"
          />
        </label>
        <Button
          type="submit"
          className="h-12 rounded-xl bg-[#5c53fe] px-7 text-white hover:bg-[#4b42e8]"
        >
          <Search className="size-4" /> Search
        </Button>
      </form>
    </div>
  )
}
