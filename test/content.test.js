import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { profile } from '../src/data/profile.js';
import { projectsData } from '../src/data/projectsData.js';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('features three projects in recruiter order and uses unique slugs', () => {
  assert.deepEqual(projectsData.filter((p) => p.featured).map((p) => p.slug), ['swamy-slabs', 'msrs-gifts-shop', 'rmp-book']);
  assert.equal(new Set(projectsData.map((p) => p.slug)).size, projectsData.length);
});

test('project links are public HTTPS URLs, not placeholders', () => {
  for (const p of projectsData) {
    assert.equal(new URL(p.github).origin, 'https://github.com');
    if (p.live) assert.equal(new URL(p.live).protocol, 'https:');
    assert.ok(p.overview && p.features.length);
  }
});

test('site metadata, project routes, and image assets point to the right places', () => {
  const sitemap = read('public/sitemap.xml');
  const html = read('index.html');
  assert.ok(html.includes(`rel="canonical" href="${profile.url}/"`));
  assert.ok(read('public/robots.txt').includes(profile.url + '/sitemap.xml'));
  for (const p of projectsData) assert.ok(sitemap.includes(`${profile.url}/projects/${p.slug}</loc>`));
  const ogImage = new URL(html.match(/property="og:image" content="([^"]+)/)[1]);
  assert.equal(ogImage.origin, profile.url);
  for (const path of [ogImage.pathname, ...projectsData.map((p) => p.thumbnail).filter(Boolean)]) {
    assert.ok(existsSync(new URL('../public' + path, import.meta.url)), path);
  }
});
