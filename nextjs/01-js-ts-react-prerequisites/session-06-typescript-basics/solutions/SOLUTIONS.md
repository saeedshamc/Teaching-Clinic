# پاسخ تمرین‌ها — جلسه ۶

## آسان
۱. ```ts
interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}
```
۲. `type Size = "S" | "M" | "L" | "XL";`

## متوسط
۳. `interface ProductResponse extends ApiResponse<Product> {}` یا `ApiResponse<Product[]>`
۴. `async function getProducts(): Promise<Product[]> { return []; }`

## سخت
۵. `type ProductUpdate = Partial<Product>;` برای update؛ `type ProductSummary = Pick<Product, "id" | "name">;` برای لیست.
۶. ```ts
type Result<T> = { ok: true; data: T } | { ok: false; error: string };
function parse(s: string): Result<number> {
  const n = Number(s);
  return isNaN(n) ? { ok: false, error: "NaN" } : { ok: true, data: n };
}
```
