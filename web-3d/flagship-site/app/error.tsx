'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section" style={{ textAlign: 'center', paddingTop: '8rem' }}>
      <h1>Something went wrong</h1>
      <p className="section-lede" style={{ margin: '0 auto 2rem' }}>
        An unexpected error occurred{error.digest ? ` (ref: ${error.digest})` : ''}.
      </p>
      <button className="btn btn-primary" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
