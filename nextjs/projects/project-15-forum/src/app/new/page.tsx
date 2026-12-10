import Link from "next/link";
import { categories } from "@/lib/forum";
import { createPost } from "../post/[id]/actions";

export const dynamic = "force-dynamic";

export default function NewPost() {
  return (
    <main className="container">
      <Link href="/" className="back">→ بازگشت</Link>
      <h1>پست جدید</h1>
      <form className="new-post-form" action={createPost}>
        <input name="title" placeholder="عنوان پست" required />
        <select name="category" defaultValue={categories[0]}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="author" placeholder="نام شما" required />
        <textarea name="content" placeholder="متن پست..." required rows={6} />
        <button type="submit">انتشار</button>
      </form>
    </main>
  );
}
