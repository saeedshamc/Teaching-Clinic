import { getOrders } from "../actions";
import type { Order } from "@/lib/products";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const orders = await getOrders();
  const order = orders.find((o) => o.id === Number(id));

  if (!order) {
    return <main className="container"><p>سفارش یافت نشد.</p></main>;
  }

  return (
    <main className="container" style={{ maxWidth: "600px" }}>
      <div className="card" style={{ textAlign: "center", padding: "3rem 2rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
        <h1>سفارش با موفقیت ثبت شد!</h1>
        <p style={{ color: "#64748b", margin: "1rem 0" }}>شماره سفارش: #{order.id}</p>
        <p>مبلغ: <strong>{order.total.toLocaleString()}</strong> تومان</p>
        <p style={{ color: "#64748b", fontSize: ".9rem", marginTop: ".5rem" }}>{order.address}</p>
        <Link href="/" className="btn" style={{ marginTop: "1.5rem", display: "inline-block" }}>بازگشت به فروشگاه</Link>
      </div>
    </main>
  );
}
