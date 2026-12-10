import { generatePosts, PAGE_SIZE } from "@/lib/posts";
import Feed from "./feed";

export default function Home() {
  const posts = generatePosts(PAGE_SIZE);
  return <Feed initial={posts} />;
}
