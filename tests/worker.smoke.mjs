import assert from 'node:assert/strict';
import test from 'node:test';
import { preview } from 'astro';

test('the built Worker serves the site and handles contact requests', async (t) => {
  const worker = await preview({ server: { host: '127.0.0.1', port: 0 } });
  t.after(() => worker.stop());
  const origin = `http://127.0.0.1:${worker.server.address().port}`;

  for (const path of ['/', '/about/', '/services/', '/clinical-supervision-illinois/', '/fees-insurance/', '/contact/']) {
    const response = await fetch(origin + path, { redirect: 'error' });
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), /<h1\b/, path);
  }

  const home = await fetch(`${origin}/home`);
  assert.equal(home.url, `${origin}/`);
  assert.equal(home.status, 200);
  const sitemap = await fetch(`${origin}/sitemap-index.xml`);
  assert.match(await sitemap.text(), /<sitemapindex\b/);

  // An empty inquiry must reach the server route but never trigger email delivery.
  const rejected = await fetch(`${origin}/api/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
    redirect: 'error',
  });
  assert.equal(rejected.status, 400);
  assert.deepEqual(await rejected.json(), { ok: false });
});
