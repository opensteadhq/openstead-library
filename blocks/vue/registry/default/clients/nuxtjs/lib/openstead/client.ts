import { createBrowserClient } from '@openstead/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NUXT_PUBLIC_OPENSTEAD_URL!,
    process.env.NUXT_PUBLIC_OPENSTEAD_PUBLISHABLE_KEY!
  )
}
