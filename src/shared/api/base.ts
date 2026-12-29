const VERCEL_HOST =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL

const SERVER_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (VERCEL_HOST ? `https://${VERCEL_HOST}` : 'http://localhost:3000')

export const API_BASE_URL =
  typeof window === 'undefined' ? `${SERVER_URL}/api` : '/api'
