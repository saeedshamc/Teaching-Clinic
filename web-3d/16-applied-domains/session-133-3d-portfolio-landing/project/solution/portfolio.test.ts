import { describe, it, expect } from 'vitest';
import { interpolateCamera, activeSection, generateHeroHTML, projectCardHTML, filterProjects, sortProjects, type ScrollSection, type PortfolioProject } from './portfolio.js';

const sections: ScrollSection[] = [
  { id: 'intro', title: 'Intro', content: 'Welcome', scrollTrigger: 0, cameraPosition: { x: 0, y: 0, z: 10 }, cameraTarget: { x: 0, y: 0, z: 0 } },
  { id: 'work', title: 'Work', content: 'Projects', scrollTrigger: 0.3, cameraPosition: { x: 5, y: 2, z: 5 }, cameraTarget: { x: 2, y: 1, z: 0 } },
  { id: 'about', title: 'About', content: 'About me', scrollTrigger: 0.6, cameraPosition: { x: -5, y: 1, z: 8 }, cameraTarget: { x: -2, y: 0, z: 0 } },
  { id: 'contact', title: 'Contact', content: 'Get in touch', scrollTrigger: 0.9, cameraPosition: { x: 0, y: 3, z: 12 }, cameraTarget: { x: 0, y: 1, z: 0 } },
];

describe('camera interpolation', () => {
  it('returns first section at start', () => {
    const cam = interpolateCamera(sections, 0);
    expect(cam.position.z).toBeCloseTo(10);
  });
  it('returns last section at end', () => {
    const cam = interpolateCamera(sections, 0.99);
    expect(cam.position.z).toBeGreaterThan(5);
  });
  it('interpolates between sections', () => {
    const cam1 = interpolateCamera(sections, 0.1);
    const cam2 = interpolateCamera(sections, 0.4);
    expect(cam2.position.x).not.toBe(cam1.position.x);
  });
  it('handles empty sections', () => {
    const cam = interpolateCamera([], 0.5);
    expect(cam.position).toBeDefined();
  });
});

describe('active section', () => {
  it('returns correct section', () => {
    expect(activeSection(sections, 0.1)?.id).toBe('intro');
    expect(activeSection(sections, 0.4)?.id).toBe('work');
    expect(activeSection(sections, 0.7)?.id).toBe('about');
  });
});

describe('hero HTML', () => {
  it('generates hero section', () => {
    const html = generateHeroHTML({
      headline: 'Creative Developer',
      subtitle: 'Building immersive web experiences',
      ctaText: 'View Work',
      ctaUrl: '#work',
      backgroundColor: '#000',
    });
    expect(html).toContain('Creative Developer');
    expect(html).toContain('hero-canvas');
    expect(html).toContain('#work');
  });
});

describe('project cards', () => {
  const project: PortfolioProject = {
    id: 'p1', title: '3D Store', description: 'E-commerce experience',
    year: 2024, tags: ['ecommerce', 'threejs'], image: '/p1.jpg', liveUrl: 'https://example.com',
  };
  it('generates project card HTML', () => {
    const html = projectCardHTML(project);
    expect(html).toContain('3D Store');
    expect(html).toContain('ecommerce');
    expect(html).toContain('View Live');
  });
});

describe('project filtering', () => {
  const projects: PortfolioProject[] = [
    { id: '1', title: 'A', description: '', year: 2024, tags: ['webgl'] },
    { id: '2', title: 'B', description: '', year: 2023, tags: ['r3f', 'react'] },
    { id: '3', title: 'C', description: '', year: 2024, tags: ['webgl', 'performance'] },
  ];
  it('filters by tag', () => {
    const filtered = filterProjects(projects, 'webgl');
    expect(filtered).toHaveLength(2);
  });
  it('returns all for "all"', () => {
    expect(filterProjects(projects, 'all')).toHaveLength(3);
  });
});

describe('project sorting', () => {
  const projects: PortfolioProject[] = [
    { id: '1', title: 'Zebra', description: '', year: 2023, tags: [] },
    { id: '2', title: 'Apple', description: '', year: 2024, tags: [] },
  ];
  it('sorts by year descending', () => {
    const sorted = sortProjects(projects, 'year');
    expect(sorted[0].year).toBe(2024);
  });
  it('sorts by title', () => {
    const sorted = sortProjects(projects, 'title');
    expect(sorted[0].title).toBe('Apple');
  });
});
