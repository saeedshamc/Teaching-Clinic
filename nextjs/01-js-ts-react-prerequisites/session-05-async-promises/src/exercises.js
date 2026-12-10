// Async exercises — node exercises.js
// Node 20+ has global fetch

async function demo() {
  // 1. fetch با json placeholder
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const todo = await res.json();
  console.log("Todo:", todo.title);

  // 2. Parallel fetch
  const [users, posts] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users?_limit=2").then(r => r.json()),
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=2").then(r => r.json()),
  ]);
  console.log("Users:", users.length, "Posts:", posts.length);

  // 3. Sequential با dependency
  const userRes = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const user = await userRes.json();
  const userPosts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
    .then(r => r.json());
  console.log(`${user.name} has ${userPosts.length} posts`);

  // 4. Error handling
  try {
    const bad = await fetch("https://jsonplaceholder.typicode.com/invalid-endpoint-404");
    if (!bad.ok) throw new Error(`HTTP ${bad.status}`);
  } catch (err) {
    console.log("Caught:", err.message);
  }
}

demo().catch(console.error);
