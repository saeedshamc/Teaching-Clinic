// پاسخ پروژه جلسه ۶ — Async Data Fetcher

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const users = {
  1: { id: 1, name: "Ali", email: "ali@example.com" },
  2: { id: 2, name: "Sara", email: "sara@example.com" },
  3: { id: 3, name: "Reza", email: "reza@example.com" },
};

const posts = {
  1: [
    { id: 1, title: "Post 1", userId: 1 },
    { id: 2, title: "Post 2", userId: 1 },
  ],
  2: [{ id: 3, title: "Post 3", userId: 2 }],
  3: [],
};

async function fetchUser(id) {
  await delay(500);
  const user = users[id];
  if (!user) throw new Error(`User ${id} not found`);
  return user;
}

async function fetchPosts(userId) {
  await delay(300);
  return posts[userId] || [];
}

async function getUserWithPosts(userId) {
  try {
    const [user, userPosts] = await Promise.all([
      fetchUser(userId),
      fetchPosts(userId),
    ]);
    return { user, posts: userPosts };
  } catch (error) {
    console.error(`Error fetching user ${userId}: ${error.message}`);
    return null;
  }
}

async function getMultipleUsers(ids) {
  const results = await Promise.allSettled(ids.map((id) => fetchUser(id)));
  return results.map((r, i) => ({
    id: ids[i],
    success: r.status === "fulfilled",
    data: r.status === "fulfilled" ? r.value : null,
    error: r.status === "rejected" ? r.reason.message : null,
  }));
}

async function main() {
  console.log("=== Async Data Fetcher ===\n");

  // Single user with posts
  const profile = await getUserWithPosts(1);
  if (profile) {
    console.log(`User: ${profile.user.name}`);
    console.log(`Posts: ${profile.posts.length}`);
  }

  // Multiple users
  console.log("\n--- Multiple users ---");
  const results = await getMultipleUsers([1, 2, 3, 999]);
  results.forEach((r) => {
    if (r.success) {
      console.log(`✅ User ${r.id}: ${r.data.name}`);
    } else {
      console.log(`❌ User ${r.id}: ${r.error}`);
    }
  });

  console.log("\nPROJECT-COMPLETE");
}

main();
