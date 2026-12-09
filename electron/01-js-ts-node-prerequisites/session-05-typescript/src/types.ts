// جلسه ۵ — TypeScript: تایپ‌های پایه و interface
// اجرا: node src/types.ts

interface User {
  id: number;
  name: string;
  email?: string;
  readonly createdAt: Date;
}

interface Product {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
}

interface Admin extends User {
  role: "admin";
  permissions: string[];
}

// Union types
type ID = string | number;
type Status = "pending" | "active" | "done" | "cancelled";

// Function types
function createUser(name: string, age: number): User {
  return {
    id: Math.floor(Math.random() * 10000),
    name,
    createdAt: new Date(),
  };
}

function formatUser(user: User): string {
  const email = user.email ?? "no email";
  return `${user.name} (${user.id}) — ${email}`;
}

// Array types
const users: User[] = [
  createUser("Ali", 30),
  createUser("Sara", 25),
  createUser("Reza", 35),
];

users[0].email = "ali@example.com";

// Optional chaining
const firstEmail = users[0]?.email?.toUpperCase();
console.log(`First email: ${firstEmail}`);

// Readonly
const admin: Admin = {
  id: 1,
  name: "Admin",
  role: "admin",
  permissions: ["read", "write", "delete"],
  createdAt: new Date(),
};

console.log(`Admin: ${admin.name} — ${admin.permissions.join(", ")}`);

// Type assertion (با احتیاط)
const rawData = { id: "123", name: "Test" } as unknown as User;
console.log(`Asserted: ${rawData.name}`);

console.log("\nUsers:");
users.forEach((u) => console.log(`  ${formatUser(u)}`));

console.log("\nSESSION-05-TYPES-OK");
