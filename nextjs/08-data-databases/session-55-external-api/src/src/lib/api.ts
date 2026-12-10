const API_URL = process.env.DJANGO_API_URL || "http://localhost:8000/api";
const API_TOKEN = process.env.DJANGO_TOKEN || "";

export async function getPosts() {
  const res = await fetch(`${API_URL}/posts/`, {
    headers: {
      "Content-Type": "application/json",
      ...(API_TOKEN && { Authorization: `Token ${API_TOKEN}` }),
    },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getPost(id: number) {
  const res = await fetch(`${API_URL}/posts/${id}/`, {
    headers: { Authorization: `Token ${API_TOKEN}` },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
