# جلسه ۲۳ — Server و Client Components

## اهداف یادگیری
- Server Component پیش‌فرض را عمیق بفهمید.
- چه زمانی `"use client"` لازم است را بدانید.
- Composition pattern (Server wrapper + Client leaf) را یاد بگیرید.
- مرز Server/Client را درست بکشید.

## پیش‌نیازها
- فاز ۲ کامل

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### مرز Server/Client
```
app/page.tsx (Server)
├── <Header /> (Server) — static HTML
├── <ProductList /> (Server) — fetch از DB
│   └── <AddToCartButton /> (Client) — "use client", onClick
└── <Footer /> (Server)
```
Client Componentها می‌توانند Server Component را به‌عنوان children بپذیرند — ولی نه برعکس.

### قواعد
- **Server**: fetch مستقیم، DB، secrets، بدون hooks/state/events
- **Client**: `"use client"` در بالای فایل — hooks، state، events، browser APIs
- Client Component نمی‌تواند Server Component import کند (مگر به‌عنوان children prop)
- Server Component می‌تواند Client Component را render کند

### الگوی Composition
```tsx
// Server Component — داده را fetch می‌کند
export default async function Page() {
  const products = await getProducts();
  return (
    <div>
      {products.map(p => (
        // children به Client Component پاس داده می‌شود
        <ProductCard key={p.id} product={p}>
          <AddToCartButton productId={p.id} /> {/* Client */}
        </ProductCard>
      ))}
    </div>
  );
}
```

### چه چیزهایی Client Component را "نشتی" می‌کنند؟
- `useState`, `useEffect`, `useContext`
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`window`, `localStorage`, `document`)
- Custom hooks که از این‌ها استفاده می‌کنند

## کد جلسه
`src/` — Server page + Client components.

## جمع‌بندی
Server پیش‌فرض، Client برای interactivity. جلسهٔ بعد Rendering Strategies.
