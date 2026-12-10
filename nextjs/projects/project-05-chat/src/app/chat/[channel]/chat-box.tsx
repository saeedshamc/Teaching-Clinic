"use client";

import { useState, useEffect, useRef } from "react";
import { sendMessage, fetchMessages, removeMessage } from "../actions";
import type { Message } from "@/lib/chat";

export default function ChatBox({ channel, initial, username }: { channel: string; initial: Message[]; username: string }) {
  const [messages, setMessages] = useState(initial);
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // polling هر ۳ ثانیه
  useEffect(() => {
    const id = setInterval(async () => {
      const fresh = await fetchMessages(channel);
      setMessages(fresh);
    }, 3000);
    return () => clearInterval(id);
  }, [channel]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    const fd = new FormData();
    fd.set("channel", channel);
    fd.set("author", username);
    fd.set("text", text);
    await sendMessage(fd);
    setText("");
    setMessages(await fetchMessages(channel));
  }

  async function handleDelete(id: number) {
    await removeMessage(id);
    setMessages(await fetchMessages(channel));
  }

  return (
    <>
      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.author === username ? "mine" : "theirs"}`}>
            {m.author !== username && <div className="author">{m.author}</div>}
            <div className="text">{m.text}</div>
            <div className="meta">
              {new Date(m.at).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })}
              {m.author === username && (
                <button className="del" onClick={() => handleDelete(m.id)}>حذف</button>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="input-bar" onSubmit={handleSend}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`پیام به ${channel}...`}
          maxLength={1000}
        />
        <button type="submit">ارسال</button>
      </form>
    </>
  );
}
