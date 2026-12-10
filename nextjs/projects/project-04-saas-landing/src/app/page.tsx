import WaitlistForm from "./waitlist-form";

const features = [
  { title: "مدیریت تسک", desc: "Kanban و لیست برای تیم شما" },
  { title: "گزارش‌گیری", desc: "داشبورد تحلیلی real-time" },
  { title: "یکپارچه‌سازی", desc: "اتصال به Slack، GitHub و بیشتر" },
];

const plans = [
  { name: "Starter", price: "رایگان", features: ["۵ پروژه", "۱۰ کاربر", "پشتیبانی ایمیلی"] },
  { name: "Pro", price: "۲۹۰ هزار/ماه", features: ["پروژه نامحدود", "کاربر نامحدود", "API", "پشتیبانی اولویت‌دار"], popular: true },
  { name: "Enterprise", price: "تماس بگیرید", features: ["Self-hosted", "SLA", "مدیر حساب اختصاصی"] },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>مدیریت تیم، ساده و قدرتمند</h1>
        <p>SaaSify به تیم شما کمک می‌کند پروژه‌ها را مدیریت، تسک‌ها را پیگیری و پیشرفت را گزارش کند.</p>
        <a href="#waitlist" className="btn">شروع رایگان</a>
      </section>

      <section className="section">
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>چرا SaaSify؟</h2>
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
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>پلن‌های قیمت‌گذاری</h2>
        <div className="pricing">
          {plans.map((p) => (
            <div key={p.name} className={`plan ${p.popular ? "popular" : ""}`}>
              <h3>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul>{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <a href="#waitlist" className="btn">انتخاب</a>
            </div>
          ))}
        </div>
      </section>

      <section className="waitlist" id="waitlist">
        <h2>در لیست انتظار بپیوندید</h2>
        <p style={{ margin: ".8rem 0 1.5rem", opacity: .8 }}>اولین دسترسی را بگیرید.</p>
        <WaitlistForm />
      </section>
    </>
  );
}
