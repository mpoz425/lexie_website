import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { submitInquiry } from '../../server/submitInquiry';

export const prerender = false;

export const POST: APIRoute = ({ request }) => submitInquiry(request, {
  apiKey: getSecret('RESEND_API_KEY'),
  sender: getSecret('CONTACT_FROM_EMAIL'),
});
