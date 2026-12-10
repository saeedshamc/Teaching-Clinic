# جلسه ۳۴ — Mutations و به‌روزرسانی داده

## اهداف یادگیری
- CRUD کامل با Server Actions پیاده کنید.
- `revalidatePath` و `revalidateTag` را بعد از mutation استفاده کنید.
- optimistic updates را بفهمید.
- الگوی "action returns state" را تسلط پیدا کنید.

## پیش‌نیازها
- جلسه ۳۳

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### CRUD کامل
```ts
"use server";

export async function createPost(data) { ... }
export async function updatePost(id, data) { ... }
export async function deletePost(id) { ... }
export async function getPosts() { ... }
```

### Revalidation بعد از mutation
```ts
import { revalidatePath, revalidateTag } from "next/cache";

export async function updatePost(id: number, data: any) {
  await db.post.update({ where: { id }, data });
  revalidatePath(`/blog/${slug}`);  // آن صفحه را revalidate کن
  revalidateTag("posts");           // همهٔ posts را revalidate کن
}
```

### Optimistic UI — useOptimistic
```tsx
"use client";
import { useOptimistic, useTransition } from "react";

function PostList({ posts }) {
  const [optimisticPosts, addOptimistic] = useOptimistic(
    posts,
    (state, newPost) => [...state, newPost]
  );

  const [isPending, startTransition] = useTransition();

  async function handleCreate(formData: FormData) {
    const newPost = { id: Date.now(), title: formData.get("title") };
    startTransition(async () => {
      addOptimistic(newPost); // فوری نمایش بده
      await createPost(formData); // بعد sync کن
    });
  }

  return optimisticPosts.map(p => <PostCard key={p.id} post={p} />);
}
```

## کد جلسه
`src/` — CRUD کامل با optimistic updates.

## جمع‌بندی
Mutations + revalidation = دادهٔ تازه بدون reload. جلسهٔ بعد Route Handlers.
