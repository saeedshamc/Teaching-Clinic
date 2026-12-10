export default function Home() {
  return (
    <main>
      <h1>Rendering Strategies</h1>
      <ul>
        <li><a href="/static">SSG — Static</a></li>
        <li><a href="/isr">ISR — Revalidated</a></li>
        <li><a href="/ssr">SSR — Dynamic</a></li>
        <li><a href="/csr">CSR — Client</a></li>
      </ul>
    </main>
  );
}
