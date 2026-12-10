export default function Home() {
  return (
    <main>
      <h1>Dynamic APIs</h1>
      <ul>
        <li><a href="/dynamic">Cookies + Headers</a></li>
        <li><a href="/search?q=test&page=2">Search Params</a></li>
        <li><a href="/explicit">Explicit Dynamic</a></li>
      </ul>
    </main>
  );
}
