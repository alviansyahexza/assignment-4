import { createFileRoute } from '@tanstack/react-router'
import { useAtomValue } from 'jotai'
import { userAtom } from '@/data/userAtom'

export const Route = createFileRoute('/profile')({
  component: RouteComponent,
})

function RouteComponent() {
    const user = useAtomValue(userAtom)
  return <div>Hello "{user.email}"!</div>
}
