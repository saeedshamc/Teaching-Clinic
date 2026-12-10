export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "remote" | "onsite" | "hybrid";
  salary: string;
}

export const jobs: Job[] = [
  { id: 1, title: "توسعه‌دهنده Next.js", company: "تک‌وب", location: "تهران", type: "hybrid", salary: "۲۵-۴۰ میلیون" },
  { id: 2, title: "طراح UI/UX", company: "دیجیتان", location: "اصفهان", type: "onsite", salary: "۱۸-۳۰ میلیون" },
  { id: 3, title: "Backend Developer", company: "رایان", location: "Remote", type: "remote", salary: "۳۰۰-۵۰۰ دلار" },
  { id: 4, title: "DevOps Engineer", company: "ابرنگار", location: "تهران", type: "onsite", salary: "۳۵-۵۵ میلیون" },
  { id: 5, title: "Frontend Developer", company: "تک‌وب", location: "Remote", type: "remote", salary: "۲۲-۳۵ میلیون" },
  { id: 6, title: "QA Engineer", company: "دیجیتان", location: "شیراز", type: "hybrid", salary: "۱۵-۲۵ میلیون" },
];

export async function getJobs(): Promise<Job[]> {
  return jobs;
}
