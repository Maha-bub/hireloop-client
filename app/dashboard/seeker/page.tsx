import Link from "next/link"
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react"

export default function SeekerDashboardPage() {
  return (
    <main className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-8 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-300">
        <header>
          <p className="text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
            Seeker workspace
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Your dashboard
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">
            Find opportunities and keep track of the jobs you have applied to.
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/browse-jobs"
            className="group flex min-h-44 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#171719] p-5 transition-colors hover:border-[#5c53fe]/40 hover:bg-[#1a1a1e] sm:p-6"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <BriefcaseBusiness className="size-5" />
            </span>
            <span className="mt-6 flex items-end justify-between gap-3">
              <span>
                <span className="block font-semibold">Browse jobs</span>
                <span className="mt-1 block text-sm text-white/50">
                  Explore current openings that match your goals.
                </span>
              </span>
              <ArrowUpRight className="mb-1 size-4 shrink-0 text-white/45 transition-colors group-hover:text-white" />
            </span>
          </Link>

          <Link
            href="/dashboard/seeker/applications"
            className="group flex min-h-44 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#171719] p-5 transition-colors hover:border-[#5c53fe]/40 hover:bg-[#1a1a1e] sm:p-6"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#aaa5ff]">
              <BriefcaseBusiness className="size-5" />
            </span>
            <span className="mt-6 flex items-end justify-between gap-3">
              <span>
                <span className="block font-semibold">My applications</span>
                <span className="mt-1 block text-sm text-white/50">
                  Review your submitted applications and their status.
                </span>
              </span>
              <ArrowUpRight className="mb-1 size-4 shrink-0 text-white/45 transition-colors group-hover:text-white" />
            </span>
          </Link>
        </section>
      </div>
    </main>
  )
}
