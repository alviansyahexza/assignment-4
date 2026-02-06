import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { loginMutation, useProfile } from '@/hooks/authHooks'


export const Route = createFileRoute('/login')({
  component: RouteComponent,
})

function RouteComponent() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { mutate: submitLogin, isPending } = loginMutation()
    const { data, isLoading } = useProfile({invalidPath: '/login', validPath: '/'})

    const handleLogin = (e: React.SubmitEvent) => {
        e.preventDefault();
        submitLogin({ email, password })
    }
    return <div className='flex justify-center items-center h-screen'>
      {isLoading ? <p>Loading...</p> :
        <main>
            <form onSubmit={handleLogin} className='p-4 space-y-4'>
              <h3 className='text-2xl font-bold'>Login</h3>
              <input onChange={(e) => { setEmail(e.target.value) }} type='email' name="email" required autoComplete="off" placeholder='Email'/>
              <input onChange={(e) => { setPassword(e.target.value) }} minLength={6} type="password" required name="password" autoComplete="off" placeholder='Password'/>
              <button 
                disabled={isPending}
                type='submit' 
              >
                Login
              </button>
            </form>
            <Link to="/register" className='p-4'>
              Don't have an Account ?
            </Link>
        </main>
      }
    </div>
}
