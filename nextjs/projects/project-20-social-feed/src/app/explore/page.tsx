import Link from "next/link";

export default function Explore() {
  return (
    <main className="container">
      <Link href="/" className="back">→ فید</Link>
      <h1>🔍 کشف</h1>
      <div className="explore-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <img key={i} src={`https://picsum.photos/300/300?random=${50 + i}`} alt="" className="explore-img" />
        ))}
      </div>
    </main>
  );
}
