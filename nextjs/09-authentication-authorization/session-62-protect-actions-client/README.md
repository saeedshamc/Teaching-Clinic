# جلسه ۶۲ — محافظت Server Actions و Client Components

## اهداف یادگیری
- Server Action را با auth محافظت کنید.
- Client Component را با session آگاه کنید.
- logout و session refresh را پیاده کنید.

## پیش‌نیازها
- جلسه ۶۱

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Server Action با auth
```ts
"use server";
import { auth } from "@/auth";

export async function deletePost(id: number) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
  if ((session.user as any).role !== "admin") throw new Error("Forbidden");
  await prisma.post.delete({ where: { id } });
}
```

### Client Component با useSession
```tsx
"use client";
import { useSession } from "next-auth/react";

export function DeleteButton() {
  const { data: session } = useSession();
  if (!session || session.user.role !== "admin") return null;
  return <button onClick={deletePost}>Delete</button>;
}
```

### Logout
```tsx
import { signOut } from "@/auth";
<button onClick={() => signOut()}>Logout</button>
```

## کد جلسه
`src/` — protected actions + client session.

## جمع‌بندی
Auth در همه لایه‌ها چک شود. جلسهٔ بعد Capstone Auth.
