# جلسه ۹۱ — getServerSideProps و getStaticProps

## اهداف یادگیری
- `getServerSideProps` برای SSR در Pages Router بنویسید.
- `getStaticProps` برای SSG بنویسید.
- تفاوت با App Router را بفهمید.

## پیش‌نیازها
- جلسه ۹۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### getServerSideProps (SSR)
```tsx
// pages/posts/[id].tsx
export async function getServerSideProps({ params }) {
  const res = await fetch(`https://api.example.com/posts/${params.id}`);
  const post = await res.json();
  return { props: { post } };
}

export default function Post({ post }) {
  return <h1>{post.title}</h1>;
}
```
هر request → server → fresh data.

### getStaticProps (SSG)
```tsx
export async function getStaticProps() {
  const res = await fetch("https://api.example.com/posts");
  const posts = await res.json();
  return { props: { posts }, revalidate: 60 };
}
```
Build time → static HTML → ISR با revalidate.

### getStaticPaths
```tsx
export async function getStaticPaths() {
  return { paths: [{ params: { id: "1" } }], fallback: "blocking" };
}
```

### App Router equivalent
```tsx
// app/posts/[id]/page.tsx
export default async function Post({ params }) {
  const post = await getPost(params.id);
  return <h1>{post.title}</h1>;
}
```

## کد جلسه
`src/` — Pages Router با data fetching.

## جمع‌بندی
getServerSideProps/getStaticProps = legacy data fetching. جلسهٔ بعد API Routes.
