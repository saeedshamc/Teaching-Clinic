import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${siteConfig.name} — a studio for immersive 3D web experiences.`,
};

export default function AboutPage() {
  return (
    <section className="section">
      <h1>About</h1>
      <p className="section-lede">
        {siteConfig.name} is a small studio obsessed with the intersection of
        design, motion and real-time graphics on the web.
      </p>
      <div className="card-grid">
        <article className="card">
          <h3>What we do</h3>
          <p>
            Immersive marketing sites, product configurators, data
            visualizations and WebXR experiences — all built on open web
            standards.
          </p>
        </article>
        <article className="card">
          <h3>How we work</h3>
          <p>
            Design and engineering in the same room. Every scene has a
            performance budget, every interaction has a keyboard path, and
            every page works without WebGL.
          </p>
        </article>
        <article className="card">
          <h3>Principles</h3>
          <p>
            3D should earn its pixels. If a flat design communicates better,
            we ship flat. Motion should guide attention, never distract.
          </p>
        </article>
      </div>
    </section>
  );
}
