// app/teacher/cours/[id]/edit/page.jsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import EditCoursForm from './EditCoursForm'

export default async function EditCoursPage({ params }) {
  const session = await getSession()
  
  if (!session || session.role !== 'teacher') {
    redirect('/auth/login')
  }

  const { id: coursId } = await params

  if (!coursId || typeof coursId !== 'string') {
    console.error('ID de cours invalide ou manquant:', coursId)
    redirect('/teacher/cours')
  }

  try {
    // Récupérer le cours avec toutes les relations
    const { data: cours, error: coursError } = await supabase
      .from('cours')
      .select(`
        *,
        faculty:faculty_id (
          id,
          name
        ),
        department:department_id (
          id,
          name
        ),
        filiere:filiere_id (
          id,
          name
        )
      `)
      .eq('id', coursId)
      .single()

    if (coursError || !cours) {
      console.error('Erreur récupération cours:', coursError?.message || 'Cours non trouvé')
      redirect('/teacher/cours')
    }

    // Vérifier les permissions
    if (cours.user_id !== session.id) {
      console.error('Accès non autorisé')
      redirect('/teacher/cours')
    }

    // Récupérer toutes les facultés avec leurs départements et filières
    const { data: faculties, error: facultiesError } = await supabase
      .from('faculties')
      .select(`
        id,
        name,
        departments:departments (
          id,
          name,
          filieres (
            id,
            name
          )
        )
      `)
      .order('name', { ascending: true })

    if (facultiesError) {
      console.error('Erreur récupération facultés:', facultiesError.message)
    }

    // Récupérer les données de l'enseignant
    const { data: teacherData, error: teacherError } = await supabase
      .from('users')
      .select(`
        id,
        full_name,
        email,
        department:department_id (
          id,
          name,
          faculty:faculty_id (
            id,
            name
          )
        ),
        filiere:filiere_id (
          id,
          name
        )
      `)
      .eq('id', session.id)
      .single()

    if (teacherError) {
      console.error('Erreur récupération enseignant:', teacherError.message)
    }

    return (
      <EditCoursForm 
        cours={cours}
        coursId={coursId}
        teacherId={session.id}
        teacherData={teacherData}
        faculties={faculties || []}
      />
    )
  } catch (error) {
    console.error('Erreur inattendue:', error)
    redirect('/teacher/cours')
  }
}