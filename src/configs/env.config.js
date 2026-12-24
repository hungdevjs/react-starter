import * as zod from 'zod';

const envSchema = zod.object({
  APP_ENV: zod.enum(['dev', 'stg', 'prd']).default('dev'),

  BACKEND_URL: zod.url().trim().default('https://jbrain-mock.vercel.app'),
});

const envs = envSchema.parse({
  APP_ENV: import.meta.env.VITE_APP_ENV,

  BACKEND_URL: import.meta.env.VITE_BACKEND_URL,
});

export default envs;
