
// // app/admin/dashboard/page.tsx
// import { redirect } from 'next/navigation'
// import { getSession } from '@/lib/auth-actions'
// import { supabase } from '@/lib/supabase'
// import AdminDashboardClient from './AdminDashboardClient'

// export default async function AdminDashboardPage() {
//     const session = await getSession()
    
//     if (!session || session.role !== 'admin') {
//         redirect('/login')
//     }

//     // Récupération des données côté serveur
//     const { data: users } = await supabase
//         .from('users')
//         .select(`
//             *,
//             department:departments(
//                 id,
//                 name,
//                 faculty:faculties(id, name)
//             )
//         `)

//     const { data: faculties } = await supabase
//         .from('faculties')
//         .select('*')

//     const { data: departments } = await supabase
//         .from('departments')
//         .select('*')
        
//     const { data: cours } = await supabase
//         .from('cours')
//         .select('*')
        
//     const { data: documents } = await supabase
//         .from('documents')
//         .select('*')
        
//     const { data: chunks } = await supabase
//         .from('document_chunks')
//         .select('*')

//     return (
//         <AdminDashboardClient 
//             initialUsers={users || []}
//             initialFaculties={faculties || []}
//             initialDepartments={departments || []}
//             initialCours={cours || []}
//             initialDocuments={documents || []}
//             initialChunks={chunks || []}
//         />
//     )
// }

// app/admin/dashboard/page.tsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import AdminDashboardClient from './AdminDashboardClient'

export default async function AdminDashboardPage() {
    const session = await getSession()
    
    if (!session || session.role !== 'admin') {
        redirect('/login')
    }

    // Récupération des données côté serveur
    const { data: users } = await supabase
        .from('users')
        .select(`
            *,
            department:departments(
                id,
                name,
                faculty:faculties(id, name)
            )
        `)

    const { data: faculties } = await supabase
        .from('faculties')
        .select('*')

    const { data: departments } = await supabase
        .from('departments')
        .select('*')
        
    const { data: cours } = await supabase
        .from('cours')
        .select('*')
        
    const { data: documents } = await supabase
        .from('documents')
        .select('*')
        
    const { data: chunks } = await supabase
        .from('document_chunks')
        .select('*')

    return (
        <AdminDashboardClient 
            initialUsers={users || []}
            initialFaculties={faculties || []}
            initialDepartments={departments || []}
            initialCours={cours || []}
            initialDocuments={documents || []}
            initialChunks={chunks || []}
        />
    )
}