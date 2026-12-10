import Link from "next/link";
import { posts } from "@/lib/social";

export default function Profile() {
  return (
    <main className="container">
      <Link href="/" className="back">→ فید</Link>
      <div className="profile-header">
        <img src="https://i.pravatar.cc/150?img=8" alt="profile" />
        <div>
          <h1>شما</h1>
          <span className="handle">@you</span>
          <p className="bio">توسعه‌دهندهٔ Next.js | عاشق یادگیری</p>
          <div className="stats">
            <span><strong>{posts.length}</strong> پست</span>
            <span><strong>۱۲۸</strong> دنبال‌کننده</span>
            <span><strong>۴۵</strong> دنبال‌شونده</span>
          </div>
        </div>
      </div>
      <h2>پست‌ها</h2>
      <div className="profile-posts">
        {posts.slice(0, 3).map((p) => (
          <div key={p.id} className="post">
            <div className="post-head">
              <img src={p.avatar} alt="" />
              <strong>{p.author}</strong>
            </div>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
