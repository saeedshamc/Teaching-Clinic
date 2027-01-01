import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${siteConfig.name} about your next 3D web project.`,
};

export default function ContactPage() {
  return (
    <section className="section">
      <h1>Contact</h1>
      <p className="section-lede">
        Tell us about your project — timeline, budget range and what success
        looks like. We reply within two business days.
      </p>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Email</h3>
          <p><a href={`mailto:hello@${siteConfig.domain}`}>hello@{siteConfig.domain}</a></p>
        </div>
        <div className="contact-card">
          <h3>What we need from you</h3>
          <p>
            Brand assets or a moodboard, the single action you want visitors to
            take, and any hard constraints — launch date, budget, platforms.
          </p>
        </div>
        <div className="contact-card">
          <h3>Response time</h3>
          <p>Usually within 48 hours. Complex briefs may take a week.</p>
        </div>
      </div>
    </section>
  );
}
