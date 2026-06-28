
// // app/student/assistant/page.jsx
// import { redirect } from 'next/navigation'
// import { getSession } from '@/lib/auth-actions'
// import { supabase } from '@/lib/supabase'
// import AssistantClient from './AssistantClient'

// export default async function AssistantPage() {
//   const session = await getSession()
  
//   if (!session || session.role !== 'student') {
//     redirect('/auth/login')
//   }

//   console.log('Session utilisateur:', {
//     id: session.id,
//     promotion: session.promotion,
//     role: session.role,
//     full_name: session.full_name,
//     email: session.email,
//     profile_image: session.profile_image,
//     created_at: session.created_at
//   })

//   // Récupérer TOUS les cours disponibles pour l'étudiant avec les infos du professeur
//   // 1. D'abord récupérer tous les cours qui correspondent à sa promotion
//   const { data: coursParPromotion, error: errorPromo } = await supabase
//     .from('cours')
//     .select(`
//       *,
//       professeur:users!cours_user_id_fkey (
//         id,
//         full_name,
//         email,
//         profile_image
//       )
//     `)
//     .eq('promotion', session.promotion)
//     .order('created_at', { ascending: false })

//   if (errorPromo) {
//     console.error('Erreur récupération cours par promotion:', errorPromo)
//   }

//   // 2. Récupérer aussi les cours sans promotion spécifique (tous niveaux)
//   const { data: coursSansPromo, error: errorSansPromo } = await supabase
//     .from('cours')
//     .select(`
//       *,
//       professeur:users!cours_user_id_fkey (
//         id,
//         full_name,
//         email,
//         profile_image
//       )
//     `)
//     .is('promotion', null)
//     .order('created_at', { ascending: false })

//   if (errorSansPromo) {
//     console.error('Erreur récupération cours sans promotion:', errorSansPromo)
//   }

//   // Combiner les résultats
//   const tousLesCours = [
//     ...(coursParPromotion || []),
//     ...(coursSansPromo || [])
//   ]

//   // Récupérer TOUS les documents pour chaque cours (pas seulement 3)
//   const documentsByCours = {}
  
//   await Promise.all(
//     tousLesCours.map(async (cours) => {
//       const { data: docs } = await supabase
//         .from('documents')
//         .select('file_name, file_type, id, created_at')
//         .eq('cours_id', cours.id)
//         .order('created_at', { ascending: false })

//       documentsByCours[cours.id] = docs || []
//     })
//   )

//   // Ajouter tous les documents à chaque cours
//   const coursAvecDocuments = tousLesCours.map(cours => ({
//     ...cours,
//     documents: documentsByCours[cours.id] || []
//   }))

//   console.log('Cours trouvés:', {
//     parPromotion: coursParPromotion?.length || 0,
//     sansPromo: coursSansPromo?.length || 0,
//     total: tousLesCours.length,
//     premierCours: coursAvecDocuments[0] ? {
//       titre: coursAvecDocuments[0].titre,
//       professeur: coursAvecDocuments[0].professeur?.full_name
//     } : null
//   })

//   // Créer l'objet utilisateur complet comme dans la Navbar
//   const user = {
//     id: session.id,
//     full_name: session.full_name || session.email?.split('@')[0] || 'Étudiant',
//     email: session.email,
//     profile_image: session.profile_image,
//     promotion: session.promotion,
//     role: session.role,
//     created_at: session.created_at
//   }

//   return (
//     <div className="container mx-auto px-4">
//       <AssistantClient 
//         user={user}
//         cours={coursAvecDocuments} // Maintenant chaque cours a TOUS ses documents + infos professeur
//       />
//     </div>
//   )
// }


// app/student/assistant/page.jsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import AssistantClient from './AssistantClient'

export default async function AssistantPage() {
  const session = await getSession()
  
  if (!session || session.role !== 'student') {
    redirect('/auth/login')
  }

  console.log('Session utilisateur:', {
    id: session.id,
    promotion: session.promotion,
    role: session.role,
    full_name: session.full_name,
    email: session.email,
    profile_image: session.profile_image,
    created_at: session.created_at
  })

  // Récupérer TOUS les cours disponibles pour l'étudiant avec les infos du professeur
  // 1. D'abord récupérer tous les cours qui correspondent à sa promotion
  const { data: coursParPromotion, error: errorPromo } = await supabase
    .from('cours')
    .select(`
      *,
      model_preference,
      professeur:users!cours_user_id_fkey (
        id,
        full_name,
        email,
        profile_image
      )
    `)
    .eq('promotion', session.promotion)
    .order('created_at', { ascending: false })

  if (errorPromo) {
    console.error('Erreur récupération cours par promotion:', errorPromo)
  }

  // 2. Récupérer aussi les cours sans promotion spécifique (tous niveaux)
  const { data: coursSansPromo, error: errorSansPromo } = await supabase
    .from('cours')
    .select(`
      *,
      model_preference,
      professeur:users!cours_user_id_fkey (
        id,
        full_name,
        email,
        profile_image
      )
    `)
    .is('promotion', null)
    .order('created_at', { ascending: false })

  if (errorSansPromo) {
    console.error('Erreur récupération cours sans promotion:', errorSansPromo)
  }

  // 3. Récupérer les préférences de modèle sauvegardées par l'étudiant
  const { data: studentPreferences, error: prefsError } = await supabase
    .from('student_model_preferences')
    .select('cours_id, model_preference')
    .eq('student_id', session.id)

  if (prefsError) {
    console.error('Erreur récupération préférences étudiant:', prefsError)
  }

  // Créer un map des préférences par cours_id
  const preferencesMap = {}
  if (studentPreferences) {
    studentPreferences.forEach(pref => {
      preferencesMap[pref.cours_id] = pref.model_preference
    })
  }

  // Combiner les résultats
  const tousLesCours = [
    ...(coursParPromotion || []),
    ...(coursSansPromo || [])
  ]

  // Récupérer TOUS les documents pour chaque cours (pas seulement 3)
  const documentsByCours = {}
  
  await Promise.all(
    tousLesCours.map(async (cours) => {
      const { data: docs } = await supabase
        .from('documents')
        .select('file_name, file_type, id, created_at, size, file_path, file_url')
        .eq('cours_id', cours.id)
        .order('created_at', { ascending: false })

      documentsByCours[cours.id] = docs || []
    })
  )

  // Ajouter tous les documents à chaque cours et les préférences étudiant
  const coursAvecDocuments = tousLesCours.map(cours => ({
    ...cours,
    documents: documentsByCours[cours.id] || [],
    student_model_preference: preferencesMap[cours.id] || null
  }))

  console.log('Cours trouvés:', {
    parPromotion: coursParPromotion?.length || 0,
    sansPromo: coursSansPromo?.length || 0,
    total: tousLesCours.length,
    avecPreferences: Object.keys(preferencesMap).length,
    premierCours: coursAvecDocuments[0] ? {
      titre: coursAvecDocuments[0].titre,
      professeur: coursAvecDocuments[0].professeur?.full_name,
      modelPreference: coursAvecDocuments[0].model_preference,
      studentPref: coursAvecDocuments[0].student_model_preference
    } : null
  })

  // Créer l'objet utilisateur complet comme dans la Navbar
  const user = {
    id: session.id,
    full_name: session.full_name || session.email?.split('@')[0] || 'Étudiant',
    email: session.email,
    profile_image: session.profile_image,
    promotion: session.promotion,
    role: session.role,
    created_at: session.created_at
  }

  return (
    <div className="container mx-auto px-4">
      <AssistantClient 
        user={user}
        cours={coursAvecDocuments}
      />
    </div>
  )
}