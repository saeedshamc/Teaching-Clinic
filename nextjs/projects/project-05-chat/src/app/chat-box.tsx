"use client";

import { useState, useEffect, useRef } from "react";
import { sendMessage, fetchMessages } from "./actions";
import type { Message } from "@/lib/messages";

export default function ChatBox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial);
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // polling هر ۳ ثانیه
  useEffect(() => {
    const id = setInterval(async () => {
      const fresh = await fetchMessages();
      setMessages(fresh);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    const fd = new FormData();
    fd.set("author", "من");
    fd.set("text", text);
    await sendMessage(fd);
    setText("");
    setMessages(await fetchMessages());
  }

  return (
    <>
      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.author === "من" ? "mine" : "theirs"}`}>
            {m.author !== "من" && <div style={{ fontSize: ".75rem", opacity: .7 }}>{m.author}</div>}
            {m.text}
            <div className="meta">{new Date(m.at).toLocaleTimeString("fa-IR")}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="input-bar" onSubmit={handleSend}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="پیام خود را بنویسید..." />
        <button type="submit">ارسال</button>
      </form>
    </>
  );
}
