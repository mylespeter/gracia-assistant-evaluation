
import { Inter } from 'next/font/google'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'EduPortal - Plateforme Académique',
  description: 'Application de gestion académique pour étudiants et enseignants',
}

export default async function RootLayout({ children }) {
  const session = await getSession()
  let userData = null
  
  // Récupérer les données complètes de l'utilisateur si connecté
  if (session) {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', session.id)
      .single()
    
    if (data) {
      userData = {
        ...session,
        profile_image: data.profile_image,
        full_name: data.full_name,
        email: data.email,
        role: data.role,
        created_at: data.created_at,
        updated_at: data.updated_at,
        matricule: data.matricule,
        promotion: data.promotion,
        credit: data.credit,
        department_id: data.department_id
      }
    }
  }
  
  return (
    <>
    
        <Navbar user={userData} />
        <main className="min-h-[calc(100vh-4rem)] max-w-6xl mx-auto">
          {children}
        </main>
    </>
        
  )
}