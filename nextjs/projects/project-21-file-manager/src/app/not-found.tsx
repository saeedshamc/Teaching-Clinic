import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ maxWidth: 600, margin: "4rem auto", padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: ".5rem" }}>404</h1>
      <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>صفحه مورد نظر یافت نشد</p>
      <Link href="/" style={{ color: "#2563eb" }}>بازگشت به خانه</Link>
    </div>
  );
}
