// app/admin/cours/page.tsx
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import { redirect } from 'next/navigation'
import AdminCoursClient from './AdminCoursClient'

export const dynamic = 'force-dynamic'

export default async function AdminCoursPage() {
  // Récupérer la session (même méthode que dans le layout racine)
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }
  
  // Récupérer les données complètes de l'utilisateur
  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('id', session.id)
    .single()
  
  if (!userData) {
    redirect('/login')
  }
  
  // Vérifier que l'utilisateur est admin
  if (userData.role !== 'admin') {
    redirect('/dashboard')
  }
  
  // Construire l'objet user complet (même structure que dans le layout)
  const user = {
    ...session,
    profile_image: userData.profile_image,
    full_name: userData.full_name,
    email: userData.email,
    role: userData.role,
    created_at: userData.created_at,
    updated_at: userData.updated_at,
    matricule: userData.matricule,
    promotion: userData.promotion,
    credit: userData.credit,
    department_id: userData.department_id
  }

  // Récupérer tous les cours avec leurs relations
  const { data: cours, error: coursError } = await supabase
    .from('cours')
    .select(`
      *,
      user:users!cours_user_id_fkey (
        id,
        full_name,
        email,
        role,
        profile_image,
        department:departments (
          id,
          name,
          faculty:faculties (
            id,
            name
          )
        )
      ),
      faculty:faculties!cours_faculty_id_fkey (
        id,
        name
      ),
      department:departments!cours_department_id_fkey (
        id,
        name
      ),
      filiere:filieres!cours_filiere_id_fkey (
        id,
        name
      ),
      cours_notes (*)
    `)
    .order('updated_at', { ascending: false })

  if (coursError) {
    console.error('Erreur lors de la récupération des cours:', coursError)
  }

  // Récupérer le nombre de documents par cours
  const { data: documentsCount } = await supabase
    .from('documents')
    .select('cours_id')
    
  const documentsCountMap = (documentsCount || []).reduce((acc: Record<string, number>, doc) => {
    acc[doc.cours_id] = (acc[doc.cours_id] || 0) + 1
    return acc
  }, {})

  // Récupérer le nombre de chunks par cours
  const { data: chunksCount } = await supabase
    .from('document_chunks')
    .select('cours_id')
    
  const chunksCountMap = (chunksCount || []).reduce((acc: Record<string, number>, chunk) => {
    acc[chunk.cours_id] = (acc[chunk.cours_id] || 0) + 1
    return acc
  }, {})

  // Ajouter les compteurs aux cours
  const coursWithCounts = (cours || []).map(c => ({
    ...c,
    documents_count: documentsCountMap[c.id] || 0,
    chunks_count: chunksCountMap[c.id] || 0
  }))

  // Récupérer les facultés
  const { data: faculties } = await supabase
    .from('faculties')
    .select('*')
    .order('name')

  // Récupérer les départements
  const { data: departments } = await supabase
    .from('departments')
    .select('*')
    .order('name')

  // Récupérer les filières
  const { data: filieres } = await supabase
    .from('filieres')
    .select('*')
    .order('name')

  return (
    <AdminCoursClient
      user={user}
      initialCours={coursWithCounts}
      initialFaculties={faculties || []}
      initialDepartments={departments || []}
      initialFilieres={filieres || []}
    />
  )
}