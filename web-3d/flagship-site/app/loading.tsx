export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        minHeight: '40vh',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--fg-dim)',
      }}
    >
      Loading…
    </div>
  );
}
