import { z } from 'zod';
import { practice } from '../practice.ts';
import { inquirySchema } from './inquiry.ts';
import { inquiryEmail } from './inquiryEmail.ts';

interface Delivery {
  apiKey?: string;
  sender?: string;
}

function result(status: number) {
  return Response.json({ ok: status === 200 }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function submitInquiry(request: Request, config: Delivery, send = fetch) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return result(403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return result(415);
  }
  if (Number(request.headers.get('content-length')) > 8192) return result(413);

  const input = inquirySchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return result(400);

  const { apiKey, sender } = config;
  if (!apiKey || !z.email().safeParse(sender).success) return result(503);

  // Only the practice receives mail. Never log contact data or return provider errors.
  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `inquiry/${input.data.requestId}`,
      },
      body: JSON.stringify({
        from: `Practice website <${sender}>`,
        to: [practice.email],
        ...inquiryEmail(input.data),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return result(502);
    const receipt = await response.json();
    return result(typeof receipt?.id === 'string' && receipt.id ? 200 : 502);
  } catch {
    return result(502);
  }
}
