import { createBrowserClient } from '@openstead/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_OPENSTEAD_URL!,
    process.env.NEXT_PUBLIC_OPENSTEAD_PUBLISHABLE_KEY!
  )
}
