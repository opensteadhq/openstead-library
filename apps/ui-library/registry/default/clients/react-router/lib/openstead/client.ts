/// <reference types="vite/types/importMeta.d.ts" />
import { createBrowserClient } from '@openstead/ssr'

export function createClient() {
  return createBrowserClient(
    import.meta.env.VITE_OPENSTEAD_URL!,
    import.meta.env.VITE_OPENSTEAD_PUBLISHABLE_KEY!
  )
}
