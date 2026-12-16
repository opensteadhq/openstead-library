import { getRandomUser } from './utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/components/ui/avatar'

const CurrentUserAvatarDemo = () => {
  const user = getRandomUser()
  const initials = user.name.split(' ').map((word) => word[0]).join('').toUpperCase()

  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <Avatar>
        {user.image && <AvatarImage src={user.image} alt={user.name} />}
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="text-sm text-foreground-light">Example avatar</span>
    </div>
  )
}

export default CurrentUserAvatarDemo
