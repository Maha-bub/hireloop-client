import { getJobs } from '@/lib/actions/jobs';

const BrowseJobPage = async ({ searchParams, }: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
    const search = await searchParams;

    const urlSearch = new URLSearchParams(search as Record<string, string>)
    const query = urlSearch.toString();
    console.log('params', search)
    console.log('query', query)
    const jobs = await getJobs(query)
    return (
        <div>
            <h3>Browse Jobs</h3>

            <ul>    {
                jobs.map((job) => (
                    <li key={job._id}>
                        <h2>{job.title}</h2>
                    </li>
                ))
            } </ul>
        </div >
    );
};

export default BrowseJobPage;