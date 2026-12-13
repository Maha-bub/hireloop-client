import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe';
import getSession from '@/lib/core/server';


export async function POST() {
    const usersSession = await getSession()
    try {
        const headersList = await headers()
        const origin = headersList.get('origin')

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
            customer_email: usersSession?.user?.email || undefined,
            billing_address_collection: 'auto',
            success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
            integration_identifier: 'Hireloop-Checkout',
        });
        return NextResponse.redirect(session.url as string, 303)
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