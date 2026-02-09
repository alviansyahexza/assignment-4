import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useProfile, updateProfileMutation } from '@/hooks/profileHooks'

export const Route = createFileRoute('/profile')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data, isLoading } = useProfile({invalidPath: '/login', validPath: ''})
  const [userState, setUserState] = useState({id: '', email: '', name: '', avatar: '', bio: '', createdAt: ''})
  const updateProfile = updateProfileMutation()

  const handleUpdateProfile = (e: React.SubmitEvent) => {
    e.preventDefault()
    updateProfile.mutate(userState)
  }
  
  useEffect(() => {
    if (data) {
      setUserState(data)
    }
  }, [data])
  
  return <div>
    <div className='flex flex-col gap-4 h-screen justify-center items-center'>
      {isLoading ? <p>Loading...</p> : 
      <div>
      <div className='flex justify-center items-center'>
        <div className='text-2xl '>
          <p>Profile</p>
        </div>
      </div>
      <form className='flex flex-col gap-4 my-5' onSubmit={handleUpdateProfile}>
        <label htmlFor="name">Name</label>
        <input type='text' name='name' value={userState.name} onChange={(e) => setUserState({ ...userState, name: e.target.value })} />
        <label htmlFor="email">Email</label>
        <input type='email' name='email' value={userState.email} onChange={(e) => setUserState({ ...userState, email: e.target.value })} />
        <label htmlFor="bio">Bio</label>
        <input type='text' name='bio' value={userState.bio} onChange={(e) => setUserState({ ...userState, bio: e.target.value })} />
        <label htmlFor="avatar">Avatar</label>
        <input type='text' name='avatar' value={userState.avatar} onChange={(e) => setUserState({ ...userState, avatar: e.target.value })} />
        <button type='submit'>Update Profile</button>
      </form>
      <Link to="/"><a>Back</a></Link>
    </div>
      }
    </div>
  </div>
}
