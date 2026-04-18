
// // app/dashboard/cours/create/page.jsx
// import { redirect } from 'next/navigation'
// import { getSession } from '@/lib/auth-actions'
// import { supabase } from '@/lib/supabase'
// import CreateCoursForm from './CreateCoursForm'

// export default async function CreateCoursPage() {
//   const session = await getSession()
  
//   // Redirection si non enseignant
//   if (!session || session.role !== 'teacher') {
//     redirect('/auth/login')
//   }

//   // Récupérer les données complètes de l'utilisateur
//   const { data: userData } = await supabase
//     .from('users')
//     .select('*')
//     .eq('id', session.id)
//     .single()

//   if (!userData) {
//     redirect('/auth/login')
//   }

//   return <CreateCoursForm teacherId={session.id} />
// }

// app/dashboard/cours/create/page.jsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import CreateCoursForm from './CreateCoursForm'

export default async function CreateCoursPage() {
  const session = await getSession()
  
  // Redirection si non enseignant
  if (!session || session.role !== 'teacher') {
    redirect('/auth/login')
  }

  // Récupérer les données complètes de l'utilisateur
  const { data: userData } = await supabase
    .from('users')
    .select(`
      *,
      department:departments (
        id,
        name,
        faculty:faculties (
          id,
          name
        )
      ),
      filiere:filieres (
        id,
        name,
        department:departments (
          id,
          name,
          faculty:faculties (
            id,
            name
          )
        )
      )
    `)
    .eq('id', session.id)
    .single()

  if (!userData) {
    redirect('/auth/login')
  }

  // Récupérer toutes les facultés avec leurs départements et filières
  const { data: faculties } = await supabase
    .from('faculties')
    .select(`
      id,
      name,
      departments:departments (
        id,
        name,
        filieres:filieres (
          id,
          name
        )
      )
    `)
    .order('name')

  return (
    <CreateCoursForm 
      teacherId={session.id} 
      teacherData={userData}
      faculties={faculties || []}
    />
  )
}