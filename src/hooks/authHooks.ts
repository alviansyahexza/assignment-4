import { userAtom } from "@/data/userAtom";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useSetAtom } from "jotai";

export const registerMutation = () => useMutation({
    mutationKey:['register'],
    mutationFn: async ({email, password}: {email: string, password: string}) => {
        const res = await fetch('http://localhost:8000/auth/register', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            email,
            password,
            }),
        })
        const data = await res.json()
        return data;
    }
})

export const loginMutation = () => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey:['login'],
        mutationFn: async ({email, password}: {email: string, password: string}): Promise<{data: { accessToken: string }}> => {
            const res = await fetch('http://localhost:8000/auth/login', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                email,
                password,
                }),
            })
            return await res.json()
        },
        onSuccess: (result) => {
            if (typeof window !== 'undefined') {
                localStorage.setItem('api-mock-token', result.data.accessToken)
            }
            navigate({ to: '/' })
        }
    })
}

export const logoutMutation = () => {
    const setUser = useSetAtom(userAtom)
    const navigate = useNavigate()
    return useMutation({
        mutationKey:['logout'],
        mutationFn: async () => {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('api-mock-token')
            }
        },
        onSuccess() {
            setUser({id: '', email: '', name: '', avatar: '', bio: '', createdAt: ''})
            navigate({ to: '/login' })
        },
    })
}

