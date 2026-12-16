/// <reference types="vite/types/importMeta.d.ts" />
import { createClient as createSupabaseClient } from '@openstead/client'

export function createClient() {
  return createSupabaseClient(
    import.meta.env.VITE_OPENSTEAD_URL!,
    import.meta.env.VITE_OPENSTEAD_PUBLISHABLE_KEY!
  )
}
