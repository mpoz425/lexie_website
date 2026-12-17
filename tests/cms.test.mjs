import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'yaml';
import { practice } from '../src/practice.ts';
import { renderRichText } from '../src/richText.ts';

const cms = parse(readFileSync('.pages.yml', 'utf8'));

// Check both directions: every input has content, and every saved value has an editor.
function checkFields(fields, data, path) {
  assert.deepEqual(fields.map(field => field.name).sort(), Object.keys(data).sort(), path);
  for (const input of fields) {
    const field = { ...cms.components[input.component], ...input };
    const key = `${path}.${field.name}`;
    const value = data[field.name];
    assert.ok(field.label && field.required, key);
    if (field.list) {
      assert.ok(Array.isArray(value) && value.length >= field.list.min, key);
    }
    for (const entry of field.list ? value : [value]) {
      if (field.type === 'object') {
        checkFields(field.fields, entry, key);
      } else if (field.type === 'number') {
        assert.ok(Number.isFinite(entry) && entry >= field.options.min, key);
      } else {
        assert.ok(['string', 'text', 'rich-text', 'image'].includes(field.type), key);
        assert.ok(typeof entry === 'string' && entry.trim(), key);
        if (field.pattern) assert.match(entry, new RegExp(field.pattern.regex), key);
        if (field.options?.maxlength) assert.ok(entry.length <= field.options.maxlength, key);
      }
    }
  }
}

test('Pages CMS covers the existing site content without allowing page deletion', () => {
  const files = readdirSync('content').map(file => `content/${file}`);
  assert.deepEqual(cms.content.map(page => page.path).sort(), files.sort());
  for (const page of cms.content) {
    assert.equal(page.type, 'file');
    assert.equal(page.operations, false);
    checkFields(page.fields, JSON.parse(readFileSync(page.path, 'utf8')), page.path);
  }
});

test('the public phone link and portrait resolve from Office & photo', () => {
  assert.match(practice.tel, /^\+1\d{10}$/);
  const { input, output, extensions } = cms.media;
  assert.ok(practice.portrait.startsWith(`${output}/`));
  assert.ok(extensions.includes(practice.portrait.split('.').pop().toLowerCase()));
  assert.ok(statSync(practice.portrait.replace(output, input)).isFile());
});

test('editor paragraphs and links render without allowing embedded HTML or scripts', () => {
  const html = renderRichText('First paragraph.\n\n[Contact me](/contact/#supervision)');
  assert.equal(html.trim(), '<p>First paragraph.</p>\n<p><a href="/contact/#supervision">Contact me</a></p>');
  const unsafe = renderRichText('<script>alert(1)</script> [link](javascript:alert) ![image](https://example.org/photo.png)');
  assert.doesNotMatch(unsafe, /<script|<img|href="javascript:/i);
});
