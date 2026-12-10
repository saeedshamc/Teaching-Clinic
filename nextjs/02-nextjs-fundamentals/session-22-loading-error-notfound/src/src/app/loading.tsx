export default function Loading() {
  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ width: "40px", height: "40px", border: "3px solid #ccc", borderTopColor: "#333", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
      <p>Loading...</p>
    </div>
  );
}
