// جلسه ۶ — Async/Await
// اجرا: node src/async-await.js

console.log("=== Async/Await ===\n");

// شبیه‌سازی API call
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: `User ${id}`, email: `user${id}@example.com` });
      } else {
        reject(new Error("Invalid user ID"));
      }
    }, 500);
  });
}

function fetchPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Post 1", userId },
        { id: 2, title: "Post 2", userId },
      ]);
    }, 300);
  });
}

// async function
async function getUserProfile(userId) {
  try {
    console.log(`Fetching user ${userId}...`);
    const user = await fetchUser(userId);
    console.log(`User fetched: ${user.name}`);

    const posts = await fetchPosts(userId);
    console.log(`Posts fetched: ${posts.length}`);

    return { user, posts };
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return null;
  }
}

// Sequential async calls
async function sequentialDemo() {
  console.log("\n--- Sequential ---");
  const user1 = await fetchUser(1);
  console.log(`User 1: ${user1.name}`);

  const user2 = await fetchUser(2);
  console.log(`User 2: ${user2.name}`);

  const user3 = await fetchUser(3);
  console.log(`User 3: ${user3.name}`);
}

// Parallel async calls
async function parallelDemo() {
  console.log("\n--- Parallel ---");
  const start = Date.now();

  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3),
  ]);

  const elapsed = Date.now() - start;
  console.log(`All fetched in ${elapsed}ms`);
  console.log(`Users: ${user1.name}, ${user2.name}, ${user3.name}`);
}

// Error handling
async function errorDemo() {
  console.log("\n--- Error handling ---");
  try {
    await fetchUser(-1); // will reject
  } catch (error) {
    console.log(`Caught error: ${error.message}`);
  }

  // .catch() way
  fetchUser(-2).catch((error) => {
    console.log(`Caught with .catch: ${error.message}`);
  });
}

// Main
async function main() {
  const profile = await getUserProfile(1);
  if (profile) {
    console.log(`\nProfile: ${profile.user.name} with ${profile.posts.length} posts`);
  }

  await sequentialDemo();
  await parallelDemo();
  await errorDemo();

  console.log("\nSESSION-06-ASYNC-OK");
}

main();
