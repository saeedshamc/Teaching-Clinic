import Kanban from "./kanban";

export default function Home() {
  return (
    <>
      <header style={{ padding: "1rem 1.5rem", background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
        <h1 style={{ fontSize: "1.2rem" }}>Kanban Board</h1>
      </header>
      <Kanban />
    </>
  );
}
