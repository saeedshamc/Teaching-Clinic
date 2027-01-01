import Scene3D from '@/components/Scene3D';
import { siteConfig, projects, posts } from '@/lib/config';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Scene3D />
        <div className="hero-content">
          <h1>{siteConfig.name}</h1>
          <p>
            Immersive 3D web experiences, product configurators and interactive
            installations — engineered for performance, accessibility and the
            open web.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="/work">See our work</a>
            <a className="btn btn-ghost" href="/contact">Start a project</a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured">
        <h2 id="featured">Featured work</h2>
        <p className="section-lede">
          A selection of projects where 3D carries the story — not just the
          decoration.
        </p>
        <div className="card-grid">
          {projects.map((p) => (
            <article className="card" key={p.slug}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="latest">
        <h2 id="latest">Latest writing</h2>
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
    </>
  );
}
