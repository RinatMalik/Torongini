// What a pasted link shows (PUB-06): index.html's tags for WhatsApp, Facebook and the like, the picture
// they name (public/share.jpg, drawn by dev/share.html), and what search engines are told.
import { describe, expect, it } from 'vitest';
import page from '../../index.html?raw';
import robots from '../../public/robots.txt?raw';
import sitemap from '../../public/sitemap.xml?raw';

const SITE = 'https://torongini.com/';
const pictures = import.meta.glob('../../public/*.jpg', { query: '?inline', import: 'default', eager: true }) as Record<string, string>;
const meta = (key: string): string | undefined =>
  page.match(new RegExp('<meta (?:property|name)="' + key + '" content="([^"]*)">'))?.[1];

/** A JPEG's width and height, from its frame header, given as a data URL. */
function jpegSize(dataUrl: string): { w: number; h: number; bytes: number } {
  const bin = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
  const at = (i: number) => bin.charCodeAt(i);
  expect([at(0), at(1)]).toEqual([0xff, 0xd8]);
  for (let i = 2; i < bin.length; ) {
    const kind = at(i + 1);
    if (kind >= 0xc0 && kind <= 0xc2) return { h: at(i + 5) * 256 + at(i + 6), w: at(i + 7) * 256 + at(i + 8), bytes: bin.length };
    i += 2 + at(i + 2) * 256 + at(i + 3);
  }
  throw new Error('No frame in the picture');
}

describe('a shared link', () => {
  it('has a name, a line and a picture, at the app’s own address', () => {
    expect(meta('og:title')).toMatch(/^Torongini/);
    expect(meta('og:description')).toBe(meta('description'));
    expect(meta('description')!.length).toBeLessThanOrEqual(160);
    expect(meta('og:url')).toBe(SITE);
    expect(page).toContain('<link rel="canonical" href="' + SITE + '">');
    expect(meta('twitter:card')).toBe('summary_large_image');
    expect(meta('og:image:alt')).toBeTruthy();
  });

  it('names a picture that is there, whole address and all, of the size it says and light enough for WhatsApp', () => {
    const url = meta('og:image')!;
    expect(url.startsWith(SITE)).toBe(true); // these sites read no relative address
    const data = pictures['../../public/' + url.slice(SITE.length)];
    expect(data, url).toBeDefined();
    const { w, h, bytes } = jpegSize(data!);
    expect([w, h]).toEqual([Number(meta('og:image:width')), Number(meta('og:image:height'))]);
    expect([w, h]).toEqual([1200, 630]);
    expect(bytes).toBeLessThan(300_000);
  });

  it('is open to search engines, which are told of the one page', () => {
    expect(robots).toContain('Sitemap: ' + SITE + 'sitemap.xml');
    expect(robots).not.toMatch(/^Disallow: \S/m);
    expect([...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])).toEqual([SITE]);
  });
});
