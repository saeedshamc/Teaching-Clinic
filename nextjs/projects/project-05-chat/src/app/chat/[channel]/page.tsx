import { channels, getMessages } from "@/lib/chat";
import ChatBox from "./chat-box";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return channels.map((c) => ({ channel: c.slug }));
}

export default async function ChatPage({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params;
  const ch = channels.find((c) => c.slug === channel);
  if (!ch) notFound();

  const messages = getMessages(channel);
  const username = "کاربر"; // در production: از session

  return (
    <div className="chat-layout">
      <aside className="sidebar">
        <h2>کانال‌ها</h2>
        {channels.map((c) => (
          <Link key={c.slug} href={`/chat/${c.slug}`} className={c.slug === channel ? "active" : ""}>
            # {c.name}
          </Link>
        ))}
      </aside>
      <div className="chat">
        <div className="chat-header">
          <strong>#{ch.name}</strong>
          <span className="topic">{ch.topic}</span>
        </div>
        <ChatBox channel={channel} initial={messages} username={username} />
      </div>
    </div>
  );
}
