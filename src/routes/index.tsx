import { createFileRoute, Link } from '@tanstack/react-router'
import { logoutMutation } from '@/hooks/authHooks'
import { useProfile } from '@/hooks/profileHooks'

export const Route = createFileRoute('/')({ component: App })

function App() {

  const { data, isLoading } = useProfile({invalidPath: '/login', validPath: ''})
  const { mutate: logout } = logoutMutation()
  const handleLogout = () => {
    logout()
  }

  return (
    <>
      <div className='flex flex-col gap-4 h-screen justify-center items-center'>
        <div className='flex justify-center items-center'>
          {isLoading ? <p>Loading...</p> : 
          <div className='text-2xl '>
            <p>Welcome</p>
            <p>{data?.email}</p>
            <div className='w-20 h-20 rounded-full overflow-hidden'>
              <img className='w-full h-full object-cover' src={data?.avatar} alt="" />
            </div>
          </div>
          }
        </div>
        <div className='flex justify-center items-center'>
          {
          !data ? 
          <Link to="/register"><button>Getting Started</button></Link> 
          : 
          <div className='flex gap-4'>
            <a href="#"><button onClick={handleLogout}>Logout</button></a>
            <Link to="/profile"><button>Edit Profile</button></Link> 
          </div>
          }
        </div>
      </div>
    </>
  )
}
