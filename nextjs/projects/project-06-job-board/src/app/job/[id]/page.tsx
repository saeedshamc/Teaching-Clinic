import { getJob, getJobs } from "@/lib/jobs";
import { notFound } from "next/navigation";
import Link from "next/link";
import ApplyForm from "./apply-form";

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ id: String(j.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJob(Number(id));
  return { title: job ? `${job.title} — ${job.company}` : "آگهی" };
}

const typeLabels: Record<string, string> = { remote: "دورکاری", onsite: "حضوری", hybrid: "ترکیبی" };
const levelLabels: Record<string, string> = { junior: "جونیور", mid: "میدل", senior: "سینیور" };

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJob(Number(id));
  if (!job) notFound();

  return (
    <main className="container" style={{ maxWidth: "800px" }}>
      <Link href="/" style={{ color: "#64748b" }}>← بازگشت به آگهی‌ها</Link>
      <div className="job-detail" style={{ marginTop: "1rem" }}>
        <h1>{job.title}</h1>
        <p style={{ color: "#475569", fontSize: "1.1rem" }}>{job.company}</p>
        <div className="meta" style={{ margin: "1rem 0" }}>
          <span>{job.location}</span>
          <span className="badge">{typeLabels[job.type]}</span>
          <span className="badge level">{levelLabels[job.level]}</span>
          <span>{job.salary}</span>
        </div>
        <p style={{ color: "#64748b", fontSize: ".9rem" }}>ثبت: {job.postedAt}</p>

        <h2 style={{ marginTop: "1.5rem" }}>توضیحات</h2>
        <p style={{ lineHeight: 1.9 }}>{job.description}</p>

        <h2 style={{ marginTop: "1.5rem" }}>الزامات</h2>
        <ul style={{ paddingRight: "1.5rem", lineHeight: 2 }}>
          {job.requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <ApplyForm jobId={job.id} />
      </div>
    </main>
  );
}
