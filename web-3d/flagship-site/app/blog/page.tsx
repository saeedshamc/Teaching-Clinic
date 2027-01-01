import type { Metadata } from 'next';
import { posts } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes on 3D web performance, React Three Fiber and WebXR.',
};

export default function BlogPage() {
  return (
    <section className="section">
      <h1>Blog</h1>
      <p className="section-lede">
        Field notes from building immersive web experiences.
      </p>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <time dateTime={post.date}>{post.date}</time>
            <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
