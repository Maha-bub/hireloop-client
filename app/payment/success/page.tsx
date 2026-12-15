import Link from "next/link"
import { CheckCircle2, CircleAlert } from "lucide-react"
import getSession from "@/lib/core/server"
import { stripe } from "@/lib/stripe"
import { checkOutVerify } from "@/lib/actions/payment"
import { getPremiumUserById } from "@/lib/api/user"

type PaymentSuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>
}

export default async function PaymentSuccessPage({
  searchParams,
}: PaymentSuccessPageProps) {
  const [{ session_id: sessionId }, userSession] = await Promise.all([
    searchParams,
    getSession(),
  ])
  const user = userSession?.user

  let paidSession = null
  let stripePaymentComplete = false
  if (sessionId && user?.id && user.email) {
    try {
      const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId)
      const belongsToUser =
        checkoutSession.client_reference_id === user.id &&
        checkoutSession.metadata?.userId === user.id &&
        checkoutSession.customer_email?.toLowerCase() === user.email.toLowerCase()

      if (
        belongsToUser &&
        checkoutSession.status === "complete" &&
        checkoutSession.payment_status === "paid"
      ) {
        stripePaymentComplete = true
        const result = await checkOutVerify(sessionId)
        if (result?.success === true) {
          paidSession = checkoutSession
        } else if (result?.message === "Payment already exists") {
          const premiumStatus = await getPremiumUserById({ userId: user.id })
          if (premiumStatus.premium) paidSession = checkoutSession
        }
      }
    } catch {
      // Treat malformed, expired, or unknown session IDs as unverified.
    }
  }

  const formattedTotal = paidSession
    ? new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: paidSession.currency ?? "usd",
    }).format((paidSession.amount_total ?? 0) / 100)
    : null

  return (
    <main className="flex min-h-[calc(100svh-80px)] items-center justify-center px-4 py-12 text-white sm:px-6">
      <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#111115] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-10">
        {paidSession ? (
          <>
            <CheckCircle2
              className="mx-auto size-14 text-emerald-400"
              aria-hidden="true"
            />
            <h1 className="mt-5 text-3xl font-semibold tracking-tight">
              Payment confirmed
            </h1>
            <p className="mt-3 leading-7 text-white/60">
              Your payment of {formattedTotal} was completed successfully. A receipt
              will be sent to {user?.email}.
            </p>
            <p className="mt-2 text-sm text-white/40">
              Reference: {paidSession.id}
            </p>
            <Link
              className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-[#5c53fe] px-6 text-white hover:bg-[#4b42f0]"
              href="/dashboard/seeker"
            >
              Go to your dashboard
            </Link>
          </>
        ) : (
          <>
            <CircleAlert
              className="mx-auto size-14 text-amber-300"
              aria-hidden="true"
            />
            <h1 className="mt-5 text-3xl font-semibold tracking-tight">
              {stripePaymentComplete
                ? "Payment received, activation pending"
                : "Payment not verified"}
            </h1>
            <p className="mt-3 leading-7 text-white/60">
              {stripePaymentComplete
                ? "Stripe confirmed your payment, but we couldn’t confirm the premium account update yet. Please contact support before trying to pay again."
                : "We couldn’t confirm a completed payment for this account. If you just paid, allow a moment and check your Stripe receipt before trying again."}
            </p>
            <Link
              className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-[#5c53fe] px-6 text-white hover:bg-[#4b42f0]"
              href="/payment"
            >
              Return to payment
            </Link>
          </>
        )}
      </section>
    </main>
  )
}
