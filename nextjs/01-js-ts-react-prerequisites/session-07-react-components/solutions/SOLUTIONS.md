# پاسخ تمرین‌ها — جلسه ۷

## آسان
۱. ```tsx
interface ButtonProps { label: string; variant?: "primary" | "secondary"; onClick: () => void }
export function Button({ label, variant = "primary", onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}
```
۲. `{buttons.map(b => <Button key={b.id} {...b} />)}`

## متوسط
۳. `<div className="modal"><div className="modal-content">{children}</div></div>`
۴. `{user.role === "admin" && <AdminPanel />}`

## سخت
۵. Tabs با Context: `Tabs` provider state را نگه می‌دارد، `Tab` و `TabPanel` با context consume می‌کنند.
۶. Props drilling = پاس دادن props از طریق چند لایه؛ Context آن را حل می‌کند (جلسه ۴۴).
