// app/page.tsx — Server Component by default (renders on server)
// This HTML is generated on the server → good for SEO
export default function Home() {
  const now = new Date().toLocaleTimeString();
  return (
    <main>
      <h1>Server-Rendered Page</h1>
      <p>Generated at: {now}</p>
      <p>This content is in the HTML sent to the browser — crawlers see it.</p>
    </main>
  );
}
