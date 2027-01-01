// 3D Portfolio & Landing — scroll-driven storytelling, project showcase,
// hero sections, case study layouts.

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  year: number;
  tags: string[];
  image?: string;
  modelUrl?: string;
  liveUrl?: string;
}

export interface ScrollSection {
  id: string;
  title: string;
  content: string;
  scrollTrigger: number; // 0-1 progress point
  cameraPosition: { x: number; y: number; z: number };
  cameraTarget: { x: number; y: number; z: number };
}

// Scroll progress → camera position interpolation
export function interpolateCamera(
  sections: ScrollSection[],
  progress: number, // 0-1
): { position: { x: number; y: number; z: number }; target: { x: number; y: number; z: number } } {
  if (sections.length === 0) {
    return { position: { x: 0, y: 0, z: 5 }, target: { x: 0, y: 0, z: 0 } };
  }

  // Find which section we're in
  const sectionIndex = Math.min(
    Math.floor(progress * sections.length),
    sections.length - 1
  );
  const sectionProgress = progress * sections.length - sectionIndex;

  const current = sections[sectionIndex];
  const next = sections[Math.min(sectionIndex + 1, sections.length - 1)];

  // Interpolate between current and next section cameras
  const t = sectionProgress;
  const lerp = (a: number, b: number) => a + (b - a) * t;

  return {
    position: {
      x: lerp(current.cameraPosition.x, next.cameraPosition.x),
      y: lerp(current.cameraPosition.y, next.cameraPosition.y),
      z: lerp(current.cameraPosition.z, next.cameraPosition.z),
    },
    target: {
      x: lerp(current.cameraTarget.x, next.cameraTarget.x),
      y: lerp(current.cameraTarget.y, next.cameraTarget.y),
      z: lerp(current.cameraTarget.z, next.cameraTarget.z),
    },
  };
}

// Determine which section is active
export function activeSection(sections: ScrollSection[], progress: number): ScrollSection | null {
  if (sections.length === 0) return null;
  const index = Math.min(Math.floor(progress * sections.length), sections.length - 1);
  return sections[index];
}

// Hero section config
export interface HeroConfig {
  headline: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  backgroundColor: string;
  modelUrl?: string;
}

export function generateHeroHTML(hero: HeroConfig): string {
  return `
<section class="hero">
  <div class="hero-content">
    <h1>${hero.headline}</h1>
    <p>${hero.subtitle}</p>
    <a href="${hero.ctaUrl}" class="cta">${hero.ctaText}</a>
  </div>
  <canvas id="hero-canvas"></canvas>
</section>
`.trim();
}

// Project card HTML
export function projectCardHTML(project: PortfolioProject): string {
  return `
<article class="project-card" data-id="${project.id}">
  ${project.image ? `<img src="${project.image}" alt="${project.title}">` : ''}
  <h3>${project.title}</h3>
  <p>${project.description}</p>
  <div class="tags">${project.tags.map(t => `<span>${t}</span>`).join('')}</div>
  <div class="meta">
    <span>${project.year}</span>
    ${project.liveUrl ? `<a href="${project.liveUrl}">View Live</a>` : ''}
  </div>
</article>
`.trim();
}

// Filter projects by tag
export function filterProjects(projects: PortfolioProject[], tag: string): PortfolioProject[] {
  if (tag === 'all') return projects;
  return projects.filter(p => p.tags.includes(tag));
}

// Sort projects
export function sortProjects(projects: PortfolioProject[], by: 'year' | 'title'): PortfolioProject[] {
  return [...projects].sort((a, b) => {
    if (by === 'year') return b.year - a.year;
    return a.title.localeCompare(b.title);
  });
}
