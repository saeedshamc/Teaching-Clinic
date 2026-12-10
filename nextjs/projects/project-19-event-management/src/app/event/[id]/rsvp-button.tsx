"use client";

import { useState } from "react";

export default function RsvpButton({ capacity }: { capacity: number }) {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="rsvp">
      <button className={confirmed ? "confirmed" : ""} onClick={() => setConfirmed(!confirmed)}>
        {confirmed ? "✓ حضور شما تأیید شد — کلیک برای لغو" : "تأیید حضور (RSVP)"}
      </button>
      <p className="attendees">ظرفیت: {capacity} نفر</p>
    </div>
  );
}
