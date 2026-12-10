import { stories, posts } from "@/lib/social";
import { Feed } from "./feed";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="container">
      <header className="topbar">
        <h1>📱 فید اجتماعی</h1>
        <nav>
          <a href="/explore">کشف</a>
          <a href="/profile">پروفایل</a>
        </nav>
      </header>

      <div className="stories">
        <div className="story add">+</div>
        {stories.map((s) => (
          <div key={s.id} className="story">
            <div className="story-ring"><img src={s.avatar} alt={s.user} /></div>
            <span>{s.user}</span>
          </div>
        ))}
      </div>

      <Feed initialPosts={posts} />
    </main>
  );
}
