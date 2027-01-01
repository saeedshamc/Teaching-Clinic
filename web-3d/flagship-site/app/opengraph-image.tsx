import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/config';

export const alt = `${siteConfig.name} — Immersive 3D web experiences`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #050816 0%, #0b1026 60%, #1e1b4b 100%)',
          color: '#e2e8f0',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#38bdf8',
            marginBottom: 24,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          Immersive 3D web experiences
        </div>
        <div style={{ fontSize: 28, color: '#94a3b8', marginTop: 32 }}>
          Next.js · React Three Fiber · WebGL · WebXR
        </div>
      </div>
    ),
    size
  );
}
