const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'



export async function applyToAJob(application: {
    jobId: string
    userId: string
    email: string
    jobTitle: string
    companyName: string
    location: string
    jobType: string
    requirements: string
    responsibilities: string
}) {
    try {
        const response = await fetch(`${BASE_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(application),
        });
        if (!response.ok) {
            throw new Error(`Failed to submit application: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}
