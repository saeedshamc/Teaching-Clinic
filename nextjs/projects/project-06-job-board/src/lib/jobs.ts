export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "remote" | "onsite" | "hybrid";
  level: "junior" | "mid" | "senior";
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
}

export const jobs: Job[] = [
  {
    id: 1, title: "توسعه‌دهنده Next.js", company: "تک‌وب", location: "تهران", type: "hybrid", level: "senior",
    salary: "۲۵-۴۰ میلیون", postedAt: "2025-03-01",
    description: "توسعه و بهبود پلتفرم اصلی با Next.js 15 و TypeScript",
    requirements: ["۳+ سال تجربه Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: 2, title: "طراح UI/UX", company: "دیجیتان", location: "اصفهان", type: "onsite", level: "mid",
    salary: "۱۸-۳۰ میلیون", postedAt: "2025-02-28",
    description: "طراحی رابط کاربری اپلیکیشن‌های موبایل و وب",
    requirements: ["Figma", "طراحی سیستم", "تجربه کاربری"],
  },
  {
    id: 3, title: "Backend Developer", company: "رایان", location: "Remote", type: "remote", level: "senior",
    salary: "۳۰۰-۵۰۰ دلار", postedAt: "2025-03-01",
    description: "توسعه API با Node.js و PostgreSQL",
    requirements: ["Node.js", "REST API", "Docker"],
  },
  {
    id: 4, title: "DevOps Engineer", company: "ابرنگار", location: "تهران", type: "onsite", level: "mid",
    salary: "۳۵-۵۵ میلیون", postedAt: "2025-02-25",
    description: "مدیریت زیرساخت cloud و CI/CD",
    requirements: ["AWS/GCP", "Kubernetes", "Terraform"],
  },
  {
    id: 5, title: "Frontend Developer", company: "تک‌وب", location: "Remote", type: "remote", level: "junior",
    salary: "۲۲-۳۵ میلیون", postedAt: "2025-03-02",
    description: "توسعه رابط کاربری با React و Next.js",
    requirements: ["React", "CSS/Tailwind", "Git"],
  },
  {
    id: 6, title: "QA Engineer", company: "دیجیتان", location: "شیراز", type: "hybrid", level: "mid",
    salary: "۱۵-۲۵ میلیون", postedAt: "2025-02-20",
    description: "تست دستی و اتوماسیون کیفیت",
    requirements: ["Playwright", "تست E2E", "مستندات"],
  },
];

export async function getJobs(): Promise<Job[]> { return jobs; }
export async function getJob(id: number): Promise<Job | undefined> { return jobs.find((j) => j.id === id); }
export async function getJobsByCompany(company: string): Promise<Job[]> { return jobs.filter((j) => j.company === company); }
export const companies = [...new Set(jobs.map((j) => j.company))];
