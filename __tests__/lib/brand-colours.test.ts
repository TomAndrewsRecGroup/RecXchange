import { execFileSync } from 'child_process';
import fs from 'fs';

const files = execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard', 'app', 'components', 'lib', 'tailwind.config.ts'],
  { encoding: 'utf8' }
)
  .split('\n')
  .filter((f) => /\.(tsx?|css)$/.test(f) && fs.existsSync(f));

// Hex, rgb() and Tailwind names from the retired purple, cyan and pink palette
const retired =
  /#(00ffff|c71df1|8b5cf6|3b82f6|22d3ee|d946ef|a855f7|ff0066|060312|0a0a0a|0a0a0f)\b|rgba?\((168, ?85, ?247|59, ?130, ?246|139, ?92, ?246|0, ?255, ?255|217, ?70, ?239)|-(cyan|fuchsia|purple|violet)-\d|grad-(text|border)|\bglass-(card|strong)\b|--rx-(violet|line|bg|muted|faint)\b/i;

describe('retired brand colours', () => {
  it('finds files to check', () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it('appear nowhere in the site or its emails', () => {
    const offenders = files.flatMap((f) =>
      fs
        .readFileSync(f, 'utf8')
        .split('\n')
        .flatMap((line, i) => (retired.test(line) ? [`${f}:${i + 1}`] : []))
    );
    expect(offenders).toEqual([]);
  });
});
