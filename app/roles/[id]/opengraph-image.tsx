import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getRoleById } from '@/lib/roles/fetch';
import { formatSalary, formatSplit } from '@/lib/roles/format';

/**
 * Dynamic Open Graph image for each role - the card people see when a role
 * is shared on LinkedIn, X, Slack, or WhatsApp. Title, salary, and the split
 * fee on petrol.
 */

export const alt = 'Live split-fee role on RecXchange';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [role, font, logo] = await Promise.all([
    getRoleById(id),
    readFile(join(process.cwd(), 'assets/SchibstedGrotesk-ExtraBold.ttf')),
    readFile(join(process.cwd(), 'public/brand/logo-silver.png'), 'base64'),
  ]);

  const title = role ? role.title : 'Live split-fee roles';
  const salary = role
    ? formatSalary(role.salaryMin, role.salaryMax, role.salaryCurrency)
    : '';
  const split =
    role?.splitAmount && role?.splitCurrency
      ? formatSplit(role.splitAmount, role.splitCurrency)
      : '';
  const location = role ? role.location : '';

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px',
        backgroundColor: '#0e4a4b',
        color: '#ffffff',
        fontFamily: 'Schibsted Grotesk',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          alt="RecXchange"
          width={240}
          height={98}
        />
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#cfe5df',
          }}
        >
          Live split-fee role
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            fontSize: title.length > 45 ? 52 : 64,
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {location ? (
          <div style={{ fontSize: 28, color: '#cfe5df' }}>{location}</div>
        ) : null}
      </div>

      <div style={{ display: 'flex', gap: 48, alignItems: 'flex-end' }}>
        {salary ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontSize: 20,
                color: '#cfe5df',
              }}
            >
              Salary
            </div>
            <div style={{ fontSize: 40, fontWeight: 800 }}>{salary}</div>
          </div>
        ) : null}
        {split ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontSize: 20,
                color: '#cfe5df',
              }}
            >
              Your split fee
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, color: '#ff7a4d' }}>
              {split}
            </div>
          </div>
        ) : null}
        <div
          style={{
            marginLeft: 'auto',
            fontSize: 24,
            color: '#cfe5df',
          }}
        >
          recxchange.io/roles
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: 'Schibsted Grotesk', data: font, weight: 800 }],
    },
  );
}
