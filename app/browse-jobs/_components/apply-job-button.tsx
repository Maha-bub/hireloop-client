"use client"

import { ArrowUpRight } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import type { ManagedJob } from "@/lib/api/jobs"
import { applyToAJob, getApplicationsCount } from "@/lib/actions/applications"
import toast from "react-hot-toast"
import { getPremiumUserById } from "@/lib/api/user"

export function ApplyJobButton({
  fullWidth = false,
  job,
}: {
  fullWidth?: boolean
  job: ManagedJob
}) {
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  const sessionUser = useSession()
  const user = sessionUser?.data?.user

  async function handleApplyJob() {
    if (submitting) return

    if (!user) {
      router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`)
      return
    } else if (user.role === 'seeker') {
      if (!job) {
        toast.error("Job details are unavailable. Please refresh and try again.")
        return
      }

      const countApplications = await getApplicationsCount(`applicationId=${job._id}`)

      let premiumUser
      try {
        premiumUser = await getPremiumUserById({ userId: user.id })
      } catch {
        toast.error("Could not check your premium status. Please try again.")
        return
      }

      if (!premiumUser.premium && countApplications.count >= 2) {
        router.push("/payment")
        toast.error("You have reached the free application limit.")
        return
      } else {
        const application = {
          jobId: job._id,
          jobTitle: job.title,
          companyName: job.company,
          location: job.location,
          jobType: job.jobType,
          requirements: job.requirements,
          responsibilities: job.responsibilities,
        }
        setSubmitting(true)
        try {
          const result = await applyToAJob(application)
          if (result?.insertedId) {
            toast.success("Application submitted successfully")
            router.push("/browse-jobs")
          } else if (result?.alreadyApplied) {
            toast("You have already applied to this job.")
          } else {
            toast.error("The application could not be saved. Please try again.")
          }
        } catch (error) {
          toast.error(error instanceof Error ? error.message : "Could not submit application.")
        } finally {
          setSubmitting(false)
        }
      }
    }
    else {
      toast.error("Only job seekers can apply to jobs.")
    }
  }

  return (
    <Button
      type="button"
      onClick={handleApplyJob}
      disabled={submitting}
      className={`h-11 shrink-0 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#4d45e8] ${fullWidth ? "w-full" : ""}`}
    >
      {submitting ? "Submitting…" : "Apply for this job"}
      <ArrowUpRight className="size-4" />
    </Button>
  )
}
