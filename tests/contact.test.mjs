import assert from 'node:assert/strict';
import test from 'node:test';
import { practice } from '../src/practice.ts';
import { submitInquiry } from '../src/server/submitInquiry.ts';

const delivery = { sender: 'website@example.org', apiKey: 'test-only' };
const general = {
  requestId: crypto.randomUUID(), topic: 'general', name: 'Taylor Lee',
  email: 'taylor+test@example.org', reply: 'Email', message: 'What are your hours?',
};
const therapy = {
  ...general, topic: 'therapy', session: 'Telehealth in Illinois', start: 'Within a month',
  phone: '(312) 555-0101', reply: 'Text message', message: '',
};
const supervision = {
  ...general, topic: 'supervision', license: 'LSW', format: 'Group', start: 'Later or flexible',
  phone: '(312) 555-0102', reply: 'Phone call',
};

function request(body, headers = {}) {
  return new Request('https://example.org/api/contact/', {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
}

test('sends the correct template and reply action to the practice only', async () => {
  for (const [input, subject, action] of [
    [general, 'General Inquiry', 'mailto:taylor%2Btest@example.org'],
    [therapy, 'Individual Therapy Inquiry', 'sms:3125550101'],
    [supervision, 'Clinical Supervision Inquiry', 'tel:3125550102'],
  ]) {
    let sent;
    const result = await submitInquiry(request(input), delivery, async (url, options) => {
      sent = { url, options };
      return Response.json({ id: 'mock-accepted' });
    });
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { ok: true });
    assert.equal(sent.url, 'https://api.resend.com/emails');
    assert.equal(sent.options.headers['Idempotency-Key'], `inquiry/${input.requestId}`);
    const mail = JSON.parse(sent.options.body);
    assert.deepEqual(mail.to, [practice.email]);
    assert.equal(mail.reply_to, input.email);
    assert.equal(mail.subject, subject);
    assert.ok(mail.html.includes(`href="${action}"`));
    assert.ok(mail.html.includes(subject));
    assert.ok(mail.text.includes(input.reply));
    assert.equal(mail.html.includes('Supervision details'), input === supervision);
    assert.equal(mail.html.includes('Therapy preferences'), input === therapy);
    assert.equal(mail.html.includes('>Message</h2>'), Boolean(input.message));
    assert.equal(mail.html.includes('>Phone</th>'), Boolean(input.phone));
  }
});

test('keeps user text separate from template markup', async () => {
  let mail;
  const input = { ...general, name: 'Lee & Co.', message: 'Fees < 200?\nThanks!' };
  await submitInquiry(request(input), delivery, async (_, options) => {
    mail = JSON.parse(options.body);
    return Response.json({ id: 'mock-accepted' });
  });
  assert.match(mail.html, /Lee &amp; Co\./);
  assert.match(mail.html, /Fees &lt; 200\?<br>Thanks!/);
  assert.ok(mail.text.includes(input.message));
});

test('rejects incomplete, mismatched and automated submissions before sending', async () => {
  let calls = 0;
  const send = async () => { calls++; };
  for (const input of [
    { ...general, message: '   ' }, { ...general, name: ' ' }, { ...general, email: 'invalid' },
    { ...general, message: 'a'.repeat(401) }, { ...general, reply: 'Phone call' },
    { ...general, website: 'filled' }, { ...general, to: 'another@example.org' },
    { ...therapy, phone: '123' }, { ...therapy, session: undefined }, { ...therapy, license: 'LSW' },
    { ...supervision, format: undefined }, { ...supervision, license: '' }, { ...supervision, start: '' },
  ]) {
    assert.equal((await submitInquiry(request(input), delivery, send)).status, 400);
  }
  assert.equal((await submitInquiry(request(general), {}, send)).status, 503);
  assert.equal((await submitInquiry(request(general, { 'sec-fetch-site': 'cross-site' }), delivery, send)).status, 403);
  assert.equal(calls, 0);
});

test('requires provider acceptance and keeps failure details private', async () => {
  for (const send of [
    async () => Response.json({ message: 'provider details' }, { status: 403 }),
    async () => Response.json({}),
    async () => { throw new Error('timeout'); },
  ]) {
    const result = await submitInquiry(request(general), delivery, send);
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { ok: false });
    assert.equal(result.headers.get('cache-control'), 'no-store');
  }
});
