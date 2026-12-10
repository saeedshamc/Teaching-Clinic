import Link from "next/link";
import { WaitlistForm } from "./forms";
import { testimonials } from "@/lib/data";

const features = [
  { title: "مدیریت تسک", desc: "Kanban و لیست برای تیم شما" },
  { title: "گزارش‌گیری", desc: "داشبورد تحلیلی real-time" },
  { title: "یکپارچه‌سازی", desc: "اتصال به Slack، GitHub و بیشتر" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>مدیریت تیم، ساده و قدرتمند</h1>
        <p>SaaSify به تیم شما کمک می‌کند پروژه‌ها را مدیریت، تسک‌ها را پیگیری و پیشرفت را گزارش کند.</p>
        <div className="hero-actions">
          <a href="#waitlist" className="btn">شروع رایگان</a>
          <Link href="/features" className="btn-outline">مشاهده قابلیت‌ها</Link>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">چرا SaaSify؟</h2>
        <div className="features">
          {features.map((f) => (
            <div key={f.title} className="feature">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">نظرات کاربران</h2>
        <div className="testimonials">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial">
              <p>"{t.text}"</p>
              <div className="author">{t.name} — {t.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">پلن‌های قیمت‌گذاری</h2>
        <p style={{ textAlign: "center", color: "#64748b" }}>
          <Link href="/pricing" style={{ color: "#2563eb" }}>مشاهده همهٔ پلن‌ها →</Link>
        </p>
      </section>

      <section className="waitlist" id="waitlist">
        <h2>در لیست انتظار بپیوندید</h2>
        <p style={{ margin: ".8rem 0 1.5rem", opacity: .8 }}>اولین دسترسی را بگیرید.</p>
        <WaitlistForm />
      </section>
    </>
  );
}
