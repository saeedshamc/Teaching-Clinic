// lib/data.ts — cached fetches

// ISR — revalidate every hour
export async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    next: { revalidate: 3600, tags: ["posts"] },
  });
  return res.json();
}

// No cache — always fresh
export async function getUser(id: number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });
  return res.json();
}

// Cache forever — manual revalidation only
export async function getConfig() {
  const res = await fetch("https://jsonplaceholder.typicode.com/config", {
    next: { tags: ["config"] },
  });
  return res.json();
}
