import type { Metadata } from 'next';
import { posts } from '@/lib/config';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

// Placeholder bodies — in production these come from MDX/CMS.
const bodies: Record<string, string[]> = {
  'shipping-3d-on-the-web': [
    'A 3D scene is a liability until you budget for it. Start with the numbers: draw calls under 50, texture memory under 64MB, and a JS payload that does not compete with the scene for parse time.',
    'Lazy-load the canvas below the fold. A hero scene can be eager; everything else waits for IntersectionObserver or a user gesture. On mobile, drop DPR to 1 and disable post-processing entirely.',
    'Measure with renderer.info, not vibes. The budget report in this repository turns those numbers into a pass/warn/fail gate in CI.',
  ],
  'r3f-production-patterns': [
    'The #1 performance mistake in React Three Fiber is putting per-frame values into React state. Mutate refs inside useFrame; let React render the tree once.',
    'Instancing is not optional at scale. One InstancedMesh with a matrix update beats five hundred meshes every single frame.',
    'Keep the render loop boring: fixed timestep for logic, clock delta for visuals, and zero allocations inside useFrame.',
  ],
  'webxr-beyond-the-demo': [
    'An XR demo works once; a product works every session. Wrap the session in a real state machine — idle, starting, running, paused, ended — and handle every rejection path.',
    'Comfort is a feature: snap or smooth locomotion, a vignette during artificial movement, and a seated mode for users who need it.',
    'Always ship the fallback. WebXR support is still patchy; the same content should degrade to a desktop 3D view, then to static HTML.',
  ],
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const paragraphs = bodies[slug] ?? [post.excerpt];

  return (
    <article className="section">
      <header>
        <time dateTime={post.date}>{post.date}</time>
        <h1>{post.title}</h1>
        <p className="section-lede">{post.excerpt}</p>
      </header>
      {paragraphs.map((p, i) => (
        <p key={i} style={{ maxWidth: '42rem' }}>{p}</p>
      ))}
    </article>
  );
}
