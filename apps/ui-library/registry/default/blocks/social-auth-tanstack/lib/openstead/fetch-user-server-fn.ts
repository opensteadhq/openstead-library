import type { Factor, User } from '@openstead/client'
import { createServerFn } from '@tanstack/react-start'

import { createClient } from '@/registry/default/clients/tanstack/lib/openstead/server'

type SSRSafeUser = User & {
  factors: (Factor & { factor_type: 'phone' | 'totp' })[]
}

export const fetchUser: () => Promise<SSRSafeUser | null> = createServerFn({
  method: 'GET',
}).handler(async () => {
  const supabase = createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error) {
    return null
  }

  return data.user as SSRSafeUser
})
