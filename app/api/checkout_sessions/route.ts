import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import getSession from '@/lib/core/server'


export async function POST(request: Request) {
    try {
        const usersSession = await getSession()
        const user = usersSession?.user

        if (!user?.id || !user.email) {
            return NextResponse.redirect(new URL('/sign-in?redirectTo=%2Fpayment', request.url), 303)
        }

        if (user.role !== 'seeker') {
            return NextResponse.json({ error: 'Only seeker accounts can purchase this plan.' }, { status: 403 })
        }

        const origin = new URL(request.url).origin

        // Create Checkout Sessions from body params.
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    // Provide the exact Price ID (for example, price_1234) of the product you want to sell
                    price: 'price_1UmnMRJnpGKzCFcQNPWhkn2E',
                    quantity: 1,
                },
            ],
            mode: 'payment',
            customer_email: user.email,
            customer_creation: 'always',
            billing_address_collection: 'auto',
            success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/payment?canceled=1`,
            client_reference_id: user.id,
            metadata: { userId: user.id },
            // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
            integration_identifier: 'Hireloop-Checkout',
        });

        if (!session.url) {
            return NextResponse.json({ error: 'Stripe did not return a checkout URL.' }, { status: 502 })
        }

        return NextResponse.redirect(session.url, 303)
    } catch (err) {
        const error = err instanceof Error ? err : new Error('An unknown error occurred.')
        const statusCode = 'statusCode' in error && typeof error.statusCode === 'number'
            ? error.statusCode
            : 500
        return NextResponse.json(
            { error: error.message },
            { status: statusCode }
        )
    }
}
