// import { redirect } from 'next/navigation'
// import { getSession } from '@/lib/auth-actions'
// import { supabase } from '@/lib/supabase'
// import AdminNav from '@/components/admin/AdminNav'
// import UsersTable from '@/components/admin/UsersTable'

// export default async function UsersPage() {
//     const session = await getSession()
    
//     if (!session || session.role !== 'admin') {
//         redirect('/login')
//     }

//     const { data: users } = await supabase
//         .from('users')
//         .select(`
//             *,
//             department:departments(name)
//         `)
//         .order('created_at', { ascending: false })

//     const userStats = {
//         total: users?.length || 0,
//         students: users?.filter(u => u.role === 'student').length || 0,
//         teachers: users?.filter(u => u.role === 'teacher').length || 0,
//         admins: users?.filter(u => u.role === 'admin').length || 0
//     }

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <AdminNav activeTab="users" />
            
//             <div className="max-w-7xl mx-auto  ">
              

//                 {/* Tableau des utilisateurs */}
//                 <div className="bg-white border border-gray-200">
//                     <div className="p-4 border-b border-gray-200">
//                         <h2 className="text-lg font-semibold text-gray-900">Liste des utilisateurs</h2>
//                     </div>
//                     <UsersTable users={users || []} />
//                 </div>
//             </div>
//         </div>
//     )
// }

// app/admin/users/page.tsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import AdminNav from '@/components/admin/AdminNav'
import UsersTable from '@/components/admin/UsersTable'
import { Users } from 'lucide-react'

export default async function UsersPage() {
    const session = await getSession()
    
    if (!session || session.role !== 'admin') {
        redirect('/login')
    }

    const { data: users } = await supabase
        .from('users')
        .select(`
            *,
            department:departments(name)
        `)
        .order('created_at', { ascending: false })

    const userStats = {
        total: users?.length || 0,
        students: users?.filter(u => u.role === 'student').length || 0,
        teachers: users?.filter(u => u.role === 'teacher').length || 0,
        admins: users?.filter(u => u.role === 'admin').length || 0
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminNav activeTab="users" />
            
            <div className="max-w-7xl mx-auto">
                {/* Tableau des utilisateurs */}
                <div className="bg-white border border-gray-200">
                    <div className="p-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Liste des utilisateurs</h2>
                    </div>
                    <UsersTable users={users || []} />
                </div>
            </div>
        </div>
    )
}