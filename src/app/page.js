import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'

export default async function Home() {
    const session = await getSession()
    
    if (session) {
        redirect(`/${session.role}/dashboard`)
    } else {
        redirect('/login')
    }
}