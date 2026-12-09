// پاسخ پروژه جلسه ۵ — Typed API Client

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

type Result<T, E = string> =
  | { ok: true; data: T }
  | { ok: false; error: E };

async function fetchData<T>(url: string): Promise<Result<T>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }
    const data = (await response.json()) as T;
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Unknown error" };
  }
}

// Mock data برای تست
const mockUsers: ApiResponse<User[]> = {
  data: [
    { id: 1, name: "Ali", email: "ali@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" },
  ],
  status: 200,
  message: "OK",
};

const mockPosts: ApiResponse<Post[]> = {
  data: [
    { id: 1, title: "First Post", body: "Hello world", userId: 1 },
    { id: 2, title: "Second Post", body: "TypeScript!", userId: 2 },
  ],
  status: 200,
  message: "OK",
};

// استفاده با type narrowing
function processUsers(response: ApiResponse<User[]>) {
  response.data.forEach((user) => {
    console.log(`${user.id}: ${user.name} <${user.email}>`);
  });
}

function processPosts(response: ApiResponse<Post[]>) {
  response.data.forEach((post) => {
    console.log(`Post ${post.id}: ${post.title} (by user ${post.userId})`);
  });
}

// تست
processUsers(mockUsers);
processPosts(mockPosts);

// تست Result type
const successResult: Result<number> = { ok: true, data: 42 };
const errorResult: Result<number> = { ok: false, error: "Failed" };

if (successResult.ok) {
  console.log(`Success: ${successResult.data}`);
}
if (errorResult.ok === false) {
  console.log(`Error: ${errorResult.error}`);
}

console.log("\nPROJECT-COMPLETE");
