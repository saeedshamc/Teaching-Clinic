export interface Tenant {
  id: string;
  name: string;
  plan: "free" | "pro" | "enterprise";
  domain?: string;
}

export interface TenantData {
  users: number;
  revenue: number;
  projects: number;
  storage: number; // GB
  members: { name: string; role: string; email: string }[];
  activity: { date: string; value: number }[];
}

export const tenants: Tenant[] = [
  { id: "acme", name: "Acme Corp", plan: "pro", domain: "acme.example.com" },
  { id: "globex", name: "Globex Inc", plan: "enterprise", domain: "globex.example.com" },
  { id: "initech", name: "Initech", plan: "free" },
];

const data: Record<string, TenantData> = {
  acme: {
    users: 1240, revenue: 45600, projects: 18, storage: 45,
    members: [
      { name: "علی محمدی", role: "Admin", email: "ali@acme.com" },
      { name: "سارا احمدی", role: "Editor", email: "sara@acme.com" },
      { name: "رضا کریمی", role: "Viewer", email: "reza@acme.com" },
    ],
    activity: [
      { date: "شنبه", value: 120 }, { date: "یکشنبه", value: 180 },
      { date: "دوشنبه", value: 150 }, { date: "سه‌شنبه", value: 220 },
      { date: "چهارشنبه", value: 190 }, { date: "پنجشنبه", value: 240 },
      { date: "جمعه", value: 80 },
    ],
  },
  globex: {
    users: 8900, revenue: 128000, projects: 45, storage: 230,
    members: [
      { name: "مریم کاظمی", role: "Admin", email: "maryam@globex.com" },
      { name: "کیان نوری", role: "Admin", email: "kian@globex.com" },
    ],
    activity: [
      { date: "شنبه", value: 800 }, { date: "یکشنبه", value: 950 },
      { date: "دوشنبه", value: 870 }, { date: "سه‌شنبه", value: 1100 },
      { date: "چهارشنبه", value: 980 }, { date: "پنجشنبه", value: 1200 },
      { date: "جمعه", value: 400 },
    ],
  },
  initech: {
    users: 45, revenue: 0, projects: 2, storage: 1,
    members: [
      { name: "پیمان صادقی", role: "Admin", email: "peyman@initech.com" },
    ],
    activity: [
      { date: "شنبه", value: 5 }, { date: "یکشنبه", value: 8 },
      { date: "دوشنبه", value: 3 }, { date: "سه‌شنبه", value: 12 },
      { date: "چهارشنبه", value: 7 }, { date: "پنجشنبه", value: 15 },
      { date: "جمعه", value: 2 },
    ],
  },
};

export function getTenant(id: string): Tenant | undefined {
  return tenants.find((t) => t.id === id);
}

export function getTenantData(id: string): TenantData {
  return data[id] ?? data.acme;
}

export function getAllTenants(): Tenant[] {
  return tenants;
}
