import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', paddingTop: '8rem' }}>
      <h1>404 — Lost in space</h1>
      <p className="section-lede" style={{ margin: '0 auto 2rem' }}>
        The page you are looking for does not exist or has moved.
      </p>
      <Link className="btn btn-primary" href="/">Back to home</Link>
    </section>
  );
}
