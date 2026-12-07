import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  ChartColumn,
  MapPin,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react"

import ctaBg from "@/app/images/cta-bg.png"
import globe from "@/app/images/globe-hero.png"
import heroDots from "@/app/images/hero-dots.png"

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

const stats = [
  { icon: Briefcase, value: "50K", label: "Active Jobs" },
  { icon: ChartColumn, value: "12K", label: "Companies" },
  { icon: Users, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

export function SiteHero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Decorative backdrop: grid, wireframe dome, dotted texture, purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_88px)]" />
        <Image
          src={ctaBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover object-top opacity-40 blur-[24px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_-15%,rgba(92,83,254,0.55),transparent_72%)]" />
        <div className="absolute inset-x-0 top-[42%] h-[460px] bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(92,83,254,0.28),transparent_72%)]" />
        <Image
          src={heroDots}
          alt=""
          width={816}
          height={505}
          className="absolute top-0 left-1/2 w-[1180px] max-w-none -translate-x-1/2 opacity-45 blur-[1px]"
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#010103]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center px-5 pt-14 pb-24 sm:px-6 sm:pt-20 lg:pt-[150px] lg:pb-40">
        {/* Announcement pill */}
        <div className="flex w-full items-center justify-center gap-4">
          <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#a8a8a8]/70 sm:block" />
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[linear-gradient(90deg,#474747_0%,#24232b_50%,#010102_100%)] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_14px_rgba(255,255,255,0.07)] sm:px-6 sm:py-2.5">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#5c53fe]/30 sm:size-6">
              <Sparkles
                className="size-3 text-[#cfc9ff] sm:size-3.5"
                aria-hidden="true"
              />
            </span>
            <span className="font-code text-[11px] whitespace-nowrap text-white sm:text-[16px] lg:text-[18px]">
              50,000+ new jobs this month
            </span>
          </span>
          <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-[#a8a8a8]/70 sm:block" />
        </div>

        {/* Headline */}
        <div className="mt-8 flex w-full max-w-[784px] flex-col items-center gap-4 text-center sm:mt-10 sm:gap-5">
          <h1 className="font-display text-[34px] leading-[1.15] font-bold tracking-[-0.035em] text-balance text-white sm:text-[46px] lg:text-[56px]">
            Find Your Dream Job Today
          </h1>
          <p className="text-[15px] leading-[1.6] text-pretty text-white/70 sm:text-[18px] lg:text-[20px]">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>
        </div>

        {/* Search */}
        <form
          action="/jobs"
          className="mt-9 flex w-full max-w-[784px] flex-col gap-2 rounded-2xl border border-white/20 bg-[#101010] p-2 sm:mt-11 sm:flex-row sm:items-center sm:gap-0 sm:pl-6"
        >
          <div className="flex flex-1 items-center gap-2.5 rounded-xl px-2.5 py-2.5 sm:px-0 sm:py-3">
            <Search className="size-5 shrink-0 text-white" aria-hidden="true" />
            <label htmlFor="hero-search-q" className="sr-only">
              Job title, skill or company
            </label>
            <input
              id="hero-search-q"
              name="q"
              type="text"
              placeholder="Job title, skill or company"
              className="w-full min-w-0 bg-transparent text-[15px] text-white placeholder:text-white/60 focus:outline-none sm:text-[16px]"
            />
          </div>

          <span
            aria-hidden="true"
            className="hidden h-8 w-px shrink-0 bg-white/20 sm:mx-6 sm:block"
          />

          <div className="flex flex-1 items-center gap-2.5 rounded-xl border-t border-white/10 px-2.5 py-2.5 sm:border-0 sm:px-0 sm:py-3">
            <MapPin className="size-5 shrink-0 text-white" aria-hidden="true" />
            <label htmlFor="hero-search-location" className="sr-only">
              Location or Remote
            </label>
            <input
              id="hero-search-location"
              name="location"
              type="text"
              placeholder="Location or Remote"
              className="w-full min-w-0 bg-transparent text-[15px] text-white placeholder:text-white/60 focus:outline-none sm:text-[16px]"
            />
          </div>

          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-4 text-white transition-colors hover:bg-[#4b42f0] sm:ml-3 sm:size-12 sm:shrink-0 sm:px-0"
          >
            <Search className="size-5" aria-hidden="true" />
            <span className="text-[15px] font-medium sm:sr-only">Search</span>
          </button>
        </form>

        {/* Trending */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="font-display text-[14px] text-white/70 sm:text-[16px]">
            Trending Position
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {trendingPositions.map((position) => (
              <Link
                key={position}
                href={`/jobs?q=${encodeURIComponent(position)}`}
                className="rounded-full border border-white/10 bg-[#1a1a1b] px-3 py-1.5 text-[13px] text-white transition-colors hover:border-white/30 hover:bg-white/10 sm:text-[14px]"
              >
                {position}
              </Link>
            ))}
          </div>
        </div>

        {/* Stats band — sits on the globe */}
        <div className="relative mt-24 w-full sm:mt-32 lg:mt-40">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10">
            <div className="absolute top-5 left-0 right-0 mx-auto h-[380px] w-[820px] rounded-full bg-[#5c53fe]/25 blur-[100px]" />
            <Image
              src={globe}
              alt=""
              className="relative mx-auto w-[720px] max-w-none -translate-y-[29%] opacity-55 mix-blend-screen sm:w-[980px] lg:w-[1240px] xl:w-[1340px]"
            />
          </div>

          <div className="relative flex flex-col items-center gap-10 sm:gap-12">
            <p className="max-w-[600px] text-center font-display text-[26px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-white/70 sm:text-[34px] lg:text-[40px]">
              Assisting over 15,000 job seekers find their dream positions.
            </p>

            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-10 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#010102_0%,#313131_100%)] p-6 sm:gap-[72px]"
                >
                  <stat.icon
                    className="size-6 text-white"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-4">
                    <p className="font-display text-[44px] leading-[1.15] font-semibold tracking-[-0.04em] text-white sm:text-[48px] lg:text-[56px]">
                      {stat.value}
                    </p>
                    <p className="text-[16px] leading-[1.65] text-white sm:text-[18px]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
