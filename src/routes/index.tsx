import { createFileRoute, Link } from '@tanstack/react-router'
import { useProfile } from '@/hooks/authHooks'
import { logoutMutation } from '@/hooks/authHooks'

export const Route = createFileRoute('/')({ component: App })

function App() {

  const { data, isLoading } = useProfile({invalidPath: '/login', validPath: '/'})
  const { mutate: logout } = logoutMutation()
  const handleLogout = () => {
    logout()
  }

  return (
    <>
      <div className="flex justify-center items-center h-screen w-screen">
        {isLoading ? <p>Loading...</p> : <p>{"data?.email"}</p>}
        <div className='flex gap-4'>
          {!data ? <Link to="/register"><button>Getting Started</button></Link> : <button onClick={handleLogout}>Logout</button>}
        </div>
      </div>
    </>
  )
}
