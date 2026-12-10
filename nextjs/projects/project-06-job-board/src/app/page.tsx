import { getJobs } from "@/lib/jobs";
import JobList from "./job-list";

export const revalidate = 300;

export default async function Home() {
  const jobs = await getJobs();
  return (
    <>
      <header><h1>JobBoard</h1></header>
      <main className="container">
        <JobList jobs={jobs} />
      </main>
    </>
  );
}
