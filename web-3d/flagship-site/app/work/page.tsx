import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Work',
  description: `Selected projects by ${siteConfig.name} — immersive 3D web experiences.`,
};

const caseStudies = [
  {
    title: 'Nebula Landing',
    client: 'Confidential',
    year: '2025',
    challenge: 'A product launch needed to feel like an event, not a webpage.',
    solution:
      'A scroll-driven scene with shader-driven nebula visuals, lazy-loaded below the fold to protect LCP.',
    result: '95+ Lighthouse performance, 3× average session duration vs. previous site.',
    tags: ['Scroll narrative', 'GLSL', 'Performance'],
  },
  {
    title: 'Orbit Configurator',
    client: 'Orbit Audio',
    year: '2025',
    challenge: 'Customers could not visualize headphone finishes before buying.',
    solution:
      'glTF-based real-time configurator with variant materials, AR preview and shareable URLs.',
    result: '18% increase in add-to-cart rate after launch.',
    tags: ['glTF', 'WebXR AR', 'E-commerce'],
  },
  {
    title: 'Pulse Dashboard',
    client: 'Pulse Health',
    year: '2024',
    challenge: 'Executives needed live data without opening five BI tools.',
    solution:
      'A 3D dashboard with instanced charts, a geo globe and server-sent live updates.',
    result: 'Daily active usage up 4×; replaces a licensed BI seat.',
    tags: ['Data viz', 'Live data', 'Instancing'],
  },
];

export default function WorkPage() {
  return (
    <section className="section">
      <h1>Work</h1>
      <p className="section-lede">
        Case studies from {siteConfig.name}. Every project ships with a
        performance budget, accessibility support and graceful fallbacks.
      </p>
      <div className="card-grid">
        {caseStudies.map((c) => (
          <article className="card" key={c.title}>
            <h3>{c.title}</h3>
            <p><strong>{c.client}</strong> · {c.year}</p>
            <p><strong>Challenge.</strong> {c.challenge}</p>
            <p><strong>Solution.</strong> {c.solution}</p>
            <p><strong>Result.</strong> {c.result}</p>
            <div className="tags">
              {c.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
