# جلسه ۵۸ — Session و JWT

## اهداف یادگیری
- JWT و Database session را مقایسه کنید.
- JWT callback و session callback را تنظیم کنید.
- custom claims را به token اضافه کنید.

## پیش‌نیازها
- جلسه ۵۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### JWT vs Database Session
| | JWT | Database |
|---|---|---|
| ذخیره | client-side (cookie) | server DB |
| revoke | سخت | آسان |
| scale | آسان | نیاز به shared session store |

### تنظیم session strategy
```ts
export const { auth } = NextAuth({
  session: { strategy: "jwt" }, // یا "database"
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
});
```

### custom claims
```ts
jwt({ token, user }) {
  token.id = user.id;
  token.role = user.role;
  return token;
}
```

## کد جلسه
`src/` — JWT با custom claims.

## جمع‌بندی
JWT برای stateless auth. جلسهٔ بعد OAuth.
