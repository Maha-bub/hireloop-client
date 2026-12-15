const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export type PremiumUserResponse = {
  premium: boolean
}

export async function getPremiumUserById({
  userId,
}: {
  userId: string
}): Promise<PremiumUserResponse> {
  const response = await fetch(
    `${BASE_URL}/users/${encodeURIComponent(userId)}/premium`,
    { cache: "no-store" },
  )

  if (!response.ok) {
    throw new Error(`Could not check premium status (${response.status}).`)
  }

  const user = (await response.json().catch(() => null)) as
    | { premium?: unknown }
    | null

  return { premium: user?.premium === true }
}

// Keep the old export name working while callers move to the singular name.
export const getPremiumUsersById = getPremiumUserById
