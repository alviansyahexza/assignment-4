import { registerMutation, useProfile } from '@/hooks/authHooks'
import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useState } from 'react'

export const Route = createFileRoute('/register')({
  component: RouteComponent,
})

function RouteComponent() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { mutate: submitRegister, isPending } = registerMutation()
  const { data, isLoading } = useProfile({invalidPath: '/register', validPath: '/'})

  const handleRegister = (e: React.SubmitEvent) => {
    e.preventDefault();
    submitRegister({ email, password })
  }

  return <div className='flex justify-center items-center h-screen'>
    {isLoading ? <p>Loading...</p> :
    <main>
        <form onSubmit={handleRegister} className='p-4 space-y-4'>
          <h3 className='text-2xl font-bold'>Sign Up</h3>
          <input onChange={(e) => { setEmail(e.target.value) }} type='email' name="email" required autoComplete="off" placeholder='Email'/>
          <input onChange={(e) => { setPassword(e.target.value) }} minLength={6} type="password" required name="password" autoComplete="off" placeholder='Password'/>
          <button 
            disabled={isPending}
            type='submit' 
          >
            Register
          </button>
        </form>
        <Link to="/login" className='p-4'>
          Already have an Account ?
        </Link>
    </main>
    }
  </div>
}
