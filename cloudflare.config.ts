import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'lexie-website',
    compatibilityDate: '2026-12-17',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      RESEND_API_KEY: bindings.secret(),
      CONTACT_FROM_EMAIL: bindings.secret(),
    },
    observability: {
      enabled: true,
      logs: { enabled: true, invocationLogs: false },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
  },
});
