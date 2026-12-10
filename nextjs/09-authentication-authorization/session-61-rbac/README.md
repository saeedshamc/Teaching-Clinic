# جلسه ۶۱ — RBAC (Role-Based Access Control)

## اهداف یادگیری
- نقش‌ها (admin, user, guest) را تعریف کنید.
- permission check در Server Component و Server Action انجام دهید.
- UI را بر اساس role مخفی کنید.

## پیش‌نیازها
- جلسه ۶۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### تعریف نقش‌ها
```ts
type Role = "admin" | "user" | "guest";

const permissions = {
  admin: ["read", "write", "delete", "manage"],
  user: ["read", "write"],
  guest: ["read"],
};
```

### check در Server Component
```tsx
import { auth } from "@/auth";
const session = await auth();
const role = session?.user?.role as Role;

if (!permissions[role].includes("delete")) {
  return <p>Access denied</p>;
}
```

### در Server Action
```ts
"use server";
export async function deleteUser(id: number) {
  const session = await auth();
  if (session?.user?.role !== "admin") throw new Error("Forbidden");
  await prisma.user.delete({ where: { id } });
}
```

### در UI
```tsx
{session?.user?.role === "admin" && <button>Delete</button>}
```

## کد جلسه
`src/` — RBAC با role check.

## جمع‌بندی
RBAC = کنترل دسترسی بر اساس نقش. جلسهٔ بعد محافظت Server Actions.
