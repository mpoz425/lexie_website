import { z } from 'zod';
import { licenses, replies, supervisionFormats, therapyFormats, timeframes } from '../contactOptions.ts';

const common = {
  requestId: z.uuid(),
  website: z.literal('').optional(), // Bot trap, never included in the email.
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.email().max(254),
  reply: z.enum(replies),
  phone: z.string().trim().max(25).refine(value =>
    !value || (/^\+?[\d ().-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, '')))
  ).optional(),
  message: z.string().trim().max(400).optional(),
};

export const inquirySchema = z.discriminatedUnion('topic', [
  z.strictObject({
    ...common,
    topic: z.literal('general'),
    message: z.string().trim().min(1).max(400),
  }),
  z.strictObject({
    ...common,
    topic: z.literal('therapy'),
    session: z.enum(therapyFormats),
    start: z.enum(timeframes),
  }),
  z.strictObject({
    ...common,
    topic: z.literal('supervision'),
    license: z.enum(licenses),
    format: z.enum(supervisionFormats),
    start: z.enum(timeframes),
  }),
]).refine(data => data.reply === 'Email' || Boolean(data.phone));

export type Inquiry = z.infer<typeof inquirySchema>;
