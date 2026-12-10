export interface Tenant {
  slug: string;
  name: string;
  plan: "free" | "pro" | "enterprise";
  color: string;
  users: number;
}

export const tenants: Tenant[] = [
  { slug: "acme", name: "Acme Corp", plan: "pro", color: "#2563eb", users: 42 },
  { slug: "globex", name: "Globex Inc", plan: "enterprise", color: "#7c3aed", users: 156 },
  { slug: "initech", name: "Initech", plan: "free", color: "#059669", users: 8 },
];

export function getTenant(slug: string): Tenant | undefined {
  return tenants.find((t) => t.slug === slug);
}
