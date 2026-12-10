// lib/api.ts — mock API با delay
const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

export async function getUser(id: number) {
  await delay(100);
  return { id, name: `User ${id}`, email: `user${id}@test.com` };
}

export async function getUserPosts(userId: number) {
  await delay(100);
  return [{ id: 1, title: "Post 1", userId }, { id: 2, title: "Post 2", userId }];
}

export async function getUserComments(userId: number) {
  await delay(100);
  return [{ id: 1, text: "Nice!", userId }];
}

export async function getPosts() {
  await delay(100);
  return [{ id: 1, title: "Hello" }, { id: 2, title: "World" }];
}

// Sequential demo
export async function getUserWithPostsSequential(id: number) {
  const user = await getUser(id);
  const posts = await getUserPosts(id);
  return { user, posts };
}

// Parallel demo
export async function getUserWithPostsParallel(id: number) {
  const [user, posts, comments] = await Promise.all([
    getUser(id),
    getUserPosts(id),
    getUserComments(id),
  ]);
  return { user, posts, comments };
}
