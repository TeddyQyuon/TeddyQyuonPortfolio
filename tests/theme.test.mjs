import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { read } from './helpers.mjs';

function paint(saved) {
  const page = {};
  runInNewContext(read('public/theme-init.js'), {
    localStorage: {
      getItem(key) {
        if (saved instanceof Error) throw saved;
        return key === 'tq-theme' ? saved : null;
      },
    },
    document: {
      documentElement: { setAttribute(key, value) { page[key] = value; } },
      querySelector(selector) {
        if (selector !== 'meta[name="theme-color"]') return null;
        return { setAttribute(key, value) { page[key] = value; } };
      },
    },
  });
  return page;
}

test('first paint matches the default HTML even when theme storage is unavailable', () => {
  const html = read('index.html');
  const initial = {
    'data-theme': html.match(/<html[^>]*data-theme="([^"]+)"/)[1],
    content: html.match(/<meta name="theme-color" content="([^"]+)"/)[1],
  };
  assert.equal(initial['data-theme'], 'light');
  for (const value of [null, 'invalid', new Error('Storage unavailable')]) {
    assert.deepEqual(paint(value), initial);
  }
});

test('returning visitors retain both theme choices before React mounts', () => {
  assert.deepEqual(paint('dark'), { 'data-theme': 'dark', content: '#101216' });
  assert.deepEqual(paint('light'), { 'data-theme': 'light', content: '#f5f7fa' });
});
