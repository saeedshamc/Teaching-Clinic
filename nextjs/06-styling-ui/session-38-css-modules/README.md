# جلسه ۳۸ — CSS Modules

## اهداف یادگیری
- `.module.css` را با scoped styles بنویسید.
- `className={styles.x}` را در کامپوننت استفاده کنید.
- با Tailwind یا global CSS ترکیب کنید.
- composition و CSS variables را بشناسید.

## پیش‌نیازها
- جلسه ۳۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### CSS Modules چیست؟
هر `.module.css` به‌صورت خودکار scoped می‌شود — class names یکتا می‌شوند و با بقیه تداخل نمی‌کنند.

### استفاده
```css
/* Button.module.css */
.button {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
}
.primary { background: #0070f3; color: white; }
.secondary { background: #eaeaea; color: black; }
```

```tsx
// Button.tsx
import styles from "./Button.module.css";

export function Button({ variant = "primary" }) {
  return <button className={`${styles.button} ${styles[variant]}`}>Click</button>;
}
```

### با Server Components
CSS Modules در Server Components هم کار می‌کنند — فقط import و className.

### CSS Variables در Modules
```css
.card {
  --card-bg: #fff;
  background: var(--card-bg);
}
```

### Composition
```css
.base { padding: 1rem; }
.card { composes: base; background: #fff; }
```
یا با Tailwind: `className={cn(styles.card, "shadow-lg")}`.

## کد جلسه
`src/` — کامپوننت با CSS Module.

## جمع‌بندی
CSS Modules = scoped styles بدون headache. جلسهٔ بعد Tailwind.
