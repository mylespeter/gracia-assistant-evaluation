import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'

export default async function StudentDashboard() {
    const session = await getSession()
    
    if (!session || session.role !== 'student') {
        redirect('/login')
    }

    const { data: user } = await supabase
        .from('users')
        .select(`
            *,
            department:departments(*, faculty:faculties(*))
        `)
        .eq('id', session.id)
        .single()

    return (
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Tableau de bord - Étudiant
            </h1>
            
            <div className="bg-white shadow rounded-lg p-6">
                <div className="flex items-center space-x-6 mb-6">
                    <img
                        className="h-24 w-24 rounded-full"
                        src={user.profile_image || '/default-avatar.png'}
                        alt={user.full_name}
                        width={96}
                        height={96}
                    />
                    <div>
                        <h2 className="text-2xl font-bold">{user.full_name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-600">Matricule: {user.matricule}</p>
                        <p className="text-gray-600">Promotion: {user.promotion}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-blue-900">Informations académiques</h3>
                        {user.department && (
                            <>
                                <p>Département: {user.department.name}</p>
                                <p>Faculté: {user.department.faculty?.name}</p>
                            </>
                        )}
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-green-900">Crédits</h3>
                        <p className="text-2xl font-bold">{user.credit} crédits</p>
                    </div>
                </div>
            </div>
        </div>
    )
}