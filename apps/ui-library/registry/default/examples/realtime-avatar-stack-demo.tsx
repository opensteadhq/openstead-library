'use client'

import { REALTIME_SUBSCRIBE_STATES } from '@openstead/client'
import { useEffect, useMemo, useState } from 'react'

import { getRandomUser } from './utils'
import { AvatarStack } from '@/registry/default/blocks/realtime-avatar-stack/components/avatar-stack'
import { RealtimeUser } from '@/registry/default/blocks/realtime-avatar-stack/hooks/use-realtime-presence-room'
import { createClient } from '@/registry/default/clients/nextjs/lib/openstead/client'

const openstead = createClient()
const roomName = 'realtime-avatar-stack-demo'

const randomUser = getRandomUser()

// This demo is using the supabase.com account to broadcast its data to a realtime channel from a normal Supabase project.
// This is a workaround to make the more interactive. Don't use it this way in production (it only works on supabase.com)
const RealtimeAvatarStackDemo = () => {
  const currentUserName = randomUser.name ?? '?'
  const currentUserImage = randomUser.image

  const [usersMap, setUsersMap] = useState<Record<string, RealtimeUser> | null>(null)

  useEffect(() => {
    const room = openstead.channel(roomName)

    room
      .on('presence', { event: 'sync' }, () => {
        const newState = room.presenceState<{ image: string; name: string }>()

        const newUsers = Object.fromEntries(
          Object.entries(newState).map(([key, values]) => [
            key,
            { name: values[0].name, image: values[0].image },
          ])
        ) as Record<string, RealtimeUser>
        setUsersMap(newUsers)
      })
      .subscribe(async (status) => {
        if (status === REALTIME_SUBSCRIBE_STATES.SUBSCRIBED) {
          await room.track({
            name: currentUserName,
            image: currentUserImage,
          })
        } else {
          setUsersMap(null)
        }
      })

    return () => {
      room.unsubscribe()
    }
  }, [currentUserName, currentUserImage])

  const avatars = useMemo(() => {
    return Object.values(usersMap || {}).map((user) => ({
      name: user.name,
      image: user.image,
    }))
  }, [usersMap])

  if (usersMap === null) {
    return null
  }

  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <AvatarStack avatars={avatars} />

      {avatars.length < 2 && (
        <div className="flex flex-col text-sm text-foreground-light">
          <span>It seems like you&apos;re the only person viewing this page.</span>
          <span>Open this page in another browser tab to see it in action.</span>
        </div>
      )}
    </div>
  )
}

export default RealtimeAvatarStackDemo
