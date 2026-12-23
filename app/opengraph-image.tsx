import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Image metadata
export const alt = 'RecXchange - Recruiter Collaboration Platform';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

// Image generation
export default async function Image() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), 'assets/SchibstedGrotesk-ExtraBold.ttf')),
    readFile(join(process.cwd(), 'public/brand/logo-silver.png'), 'base64'),
  ]);

  const share = (label: string, background: string) => (
    <div
      style={{
        display: 'flex',
        flex: 1,
        alignItems: 'center',
        padding: '0 36px',
        fontSize: 32,
        borderRadius: 12,
        background,
        color: '#0b2b2c',
      }}
    >
      {label}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 72px 64px',
          fontFamily: 'Schibsted Grotesk',
          background: '#0e4a4b',
          color: '#ffffff',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          alt=""
          width={320}
          height={131}
          style={{ marginLeft: -4 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.1 }}>
            15,000+ recruiters splitting fees on placements
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: '#cfe5df' }}>
            Access 270M candidates • $750K+ in live fees
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', height: 108 }}>
          {share('You bring the role', '#ff7a4d')}
          {share('They bring the candidate', '#cfe5df')}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Schibsted Grotesk', data: font, weight: 800 }],
    }
  );
}
