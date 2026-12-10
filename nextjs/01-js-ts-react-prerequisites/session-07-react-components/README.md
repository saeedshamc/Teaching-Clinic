# جلسه ۷ — کامپوننت‌ها و Props در React

## اهداف یادگیری
- کامپوننت function بنویسید.
- Props را با TypeScript تایپ کنید.
- لیست کامپوننت‌ها را با `.map` رندر کنید.
- Conditional rendering و Composition را بفهمید.

## پیش‌نیازها
- جلسه ۶ (TypeScript)

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### کامپوننت Function
```tsx
interface UserCardProps {
  name: string;
  role: string;
  avatar?: string;
}

export function UserCard({ name, role, avatar }: UserCardProps) {
  return (
    <div className="card">
      {avatar && <img src={avatar} alt={name} />}
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}
```

### استفاده
```tsx
<UserCard name="Ali" role="admin" />
```

### لیست با map
```tsx
{users.map(user => (
  <UserCard key={user.id} name={user.name} role={user.role} />
))}
```
`key` اجباری است — React برای diff کردن لیست‌ها استفاده می‌کند.

### Conditional Rendering
```tsx
{isLoading && <Spinner />}
{error ? <ErrorMsg msg={error} /> : <Content />}
{user.role === "admin" && <AdminPanel />}
```

### Composition — children
```tsx
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

<Card><h1>Title</h1><p>Body</p></Card>
```

### در Next.js
- Server Componentها props می‌گیرند ولی نمی‌توانند state/event handler داشته باشند
- Client Componentها (`"use client"`) همهٔ قابلیت‌های React را دارند

## کد جلسه
`src/` — کامپوننت‌های React با TypeScript.

## جمع‌بندی
کامپوننت + Props پایهٔ همهٔ UI است. جلسهٔ بعد Hooks.
