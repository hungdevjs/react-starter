import * as zod from 'zod';

const envSchema = zod.object({
  APP_ENV: zod.enum(['dev', 'stg', 'prd']),

  BACKEND_URL: zod.url().trim(),
});

const envs = envSchema.parse({
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,

  BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

export default envs;
