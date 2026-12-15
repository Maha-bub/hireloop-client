const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'

export const checkOutVerify = async (sessionId: string) => {
    const response = await fetch(`${BASE_URL}/payments/checkout-verify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ sessionId }),
        cache: 'no-store',
    })
    const result = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(result?.message || 'Payment verification request failed.')
    }

    return result
}

