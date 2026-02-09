import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useSetAtom } from "jotai";
import { userAtom } from "@/data/userAtom";

export const useProfile = ({invalidPath, validPath}: {invalidPath: string, validPath: string}) => {
    const navigate = useNavigate()
    const token = typeof window !== 'undefined' ? localStorage.getItem('api-mock-token') : null
    const setUser = useSetAtom(userAtom)

    return useQuery({
        queryKey:['profile'],
        queryFn: async () => {
            if (!token) {
                navigate({ to: invalidPath })
                return {id: '', email: '', name: '', avatar: '', bio: '', createdAt: ''}
            }
            const res = await fetch('http://localhost:8000/profile/me', {
                method: 'GET',
                headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
                },
            })
            if (res.status === 401) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('api-mock-token')
                }
                navigate({ to: invalidPath })
                return {id: '', email: '', name: '', avatar: '', bio: '', createdAt: ''}
            }
            const data = await res.json()
            setUser(data.data)
            navigate({ to: validPath })
            return data.data;
        },
    })
}

export const updateProfileMutation = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('api-mock-token') : null
    return useMutation({
        mutationFn: async (data: {name: string, email: string, avatar: string, bio: string}) => {
            const res = await fetch('http://localhost:8000/profile/me', {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data),
            })
            if (res.status === 401) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('api-mock-token')
                }
                return {id: '', email: '', name: '', avatar: '', bio: '', createdAt: ''}
            }
            const resData = await res.json()
            return resData.data;
        },
    })
}