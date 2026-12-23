import fs from 'fs';
import path from 'path';

const css = fs.readFileSync(path.join(process.cwd(), 'app/globals.css'), 'utf8');

const token = (name: string) => {
  const match = css.match(new RegExp(`--rx-${name}:\\s*(#[0-9a-f]{6})`, 'i'));
  if (!match) throw new Error(`Missing colour token --rx-${name}`);
  return match[1];
};

const luminance = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(token(a)), luminance(token(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe('brand colour contrast', () => {
  it.each([
    ['ink', 'ground'],
    ['ink', 'surface'],
    ['ink-soft', 'ground'],
    ['ink-soft', 'surface'],
    ['petrol', 'ground'],
    ['petrol', 'mint'],
    ['ink', 'mint'],
    ['ink', 'coral'],
    ['ink', 'coral-hover'],
    ['surface', 'petrol'],
    ['mint', 'petrol'],
    ['error', 'ground'],
    ['success', 'ground'],
  ])('%s text on %s is at least 4.5:1', (text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['control', 'ground'],
    ['control', 'surface'],
    ['petrol', 'coral'],
  ])('%s edge on %s is at least 3:1', (edge, background) => {
    expect(contrast(edge, background)).toBeGreaterThanOrEqual(3);
  });
});
