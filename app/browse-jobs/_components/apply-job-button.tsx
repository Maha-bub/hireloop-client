"use client"

import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import { JobFormEntries } from "@/lib/actions/jobs"

export function ApplyJobButton({ fullWidth = false, job }: { fullWidth?: boolean, job: JobFormEntries }) {
  const router = useRouter()
  const sessionUser = useSession()


  function handleApplyJob() {
    console.log("Apply for this job clicked")
    if (!sessionUser?.data?.user) {
      router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`)
      return
    }
  }

  return (
    <Button
      type="button"
      onClick={handleApplyJob}
      className={`h-11 shrink-0 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#4d45e8] ${fullWidth ? "w-full" : ""}`}
    >
      Apply for this job <ArrowUpRight className="size-4" />
    </Button>
  )
}
