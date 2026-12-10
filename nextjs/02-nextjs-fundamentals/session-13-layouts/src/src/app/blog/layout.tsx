export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div style={{ background: "#f0f0f0", padding: "0.5rem 1rem" }}>
        Blog Header — banner specific to blog section
      </div>
      {children}
    </div>
  );
}
