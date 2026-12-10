"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const es = new EventSource("/api/events");
    es.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setTime(new Date(data.time).toLocaleTimeString());
    };
    return () => es.close();
  }, []);

  return <div className="text-2xl font-mono">{time || "Connecting..."}</div>;
}
