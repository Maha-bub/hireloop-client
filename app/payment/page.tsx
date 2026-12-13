import Link from "next/link"
import {
    ArrowLeft,
    ArrowRight,
    Check,
    LockKeyhole,
    ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const planFeatures = [
    "Apply to up to 30 jobs each month",
    "Unlimited saved jobs",
    "Application tracking",
    "Salary insights",
]
export default async function PaymentPage({ searchParams }: {
    searchParams: Promise<{ plan?: string; canceled?: string }>
}) {
    const { canceled } = await searchParams
    if (canceled) {
        console.log('payment canceled ')
    }


    return (
        <main className="relative isolate min-h-[calc(100svh-80px)] overflow-hidden px-4 py-12 text-white sm:px-6 sm:py-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -top-56 left-1/2 size-136 -translate-x-1/2 rounded-full bg-[#5c53fe]/15 blur-[120px]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-size-[72px_72px]" />
            </div>

            <div className="mx-auto w-full max-w-5xl">
                <Link
                    href="/browse-jobs"
                    className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back to jobs
                </Link>

                <div className="mb-9 max-w-2xl">
                    <p className="mb-3 text-sm font-medium text-[#a7a1ff]">
                        HireLoop Pro
                    </p>
                    <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                        Keep your job search moving
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-white/55 sm:text-base">
                        Upgrade your seeker plan to get more applications and tools to help
                        you find the right opportunity.
                    </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                    <section className="rounded-3xl border border-white/10 bg-[#111115]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-6">
                            <div>
                                <span className="inline-flex rounded-full border border-[#8b83ff]/20 bg-[#5c53fe]/10 px-3 py-1 text-xs font-medium text-[#c7c3ff]">
                                    Monthly plan
                                </span>
                                <h2 className="mt-4 text-2xl font-semibold">Pro</h2>
                                <p className="mt-1 text-sm text-white/50">
                                    More room to find your next role.
                                </p>
                            </div>
                            <p className="text-right">
                                <span className="text-3xl font-semibold tracking-tight">
                                    $19
                                </span>
                                <span className="text-sm text-white/45"> / month</span>
                            </p>
                        </div>

                        <div className="py-6">
                            <h3 className="text-sm font-medium text-white/80">
                                Included with Pro
                            </h3>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {planFeatures.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-2.5 text-sm leading-5 text-white/65"
                                    >
                                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#5c53fe]/15 text-[#b8b2ff]">
                                            <Check className="size-3.5" aria-hidden="true" />
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 text-sm leading-6 text-white/50">
                            Your plan renews monthly. You can manage or cancel your
                            subscription from your account once billing is available.
                        </div>
                    </section>

                    <aside className="rounded-3xl border border-white/10 bg-[#111115]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8">
                        <h2 className="text-lg font-semibold">Order summary</h2>

                        <div className="mt-6 flex items-start justify-between gap-4 border-b border-white/8 pb-5 text-sm">
                            <div>
                                <p className="font-medium text-white/85">HireLoop Pro</p>
                                <p className="mt-1 text-white/45">Monthly subscription</p>
                            </div>
                            <span className="font-medium">$19.00</span>
                        </div>

                        <div className="flex justify-between py-5 text-sm">
                            <span className="text-white/55">Due today</span>
                            <span className="text-lg font-semibold">$19.00</span>
                        </div>

                        <form action="/api/checkout_sessions" method="POST">
                            <Button
                                type="submit"
                                className="group h-12 w-full gap-2 rounded-xl bg-[#5c53fe] text-sm font-semibold text-white shadow-lg shadow-[#5c53fe]/20 transition hover:bg-[#7068ff]"
                            >
                                Continue to payment
                                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Button>
                        </form>



                        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4">
                            <ShieldCheck
                                className="mt-0.5 size-5 shrink-0 text-emerald-300"
                                aria-hidden="true"
                            />
                            <p className="text-xs leading-5 text-white/50">
                                Secure card checkout will be handled by Stripe. Your payment
                                details are not collected on this page.
                            </p>
                        </div>

                        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-white/35">
                            <LockKeyhole className="size-3.5" aria-hidden="true" />
                            No payment will be taken until checkout is connected.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    )
}
