import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import AdminNav from '@/components/admin/AdminNav'
import CreateForms from '@/components/admin/CreateForms'

export default async function CreatePage() {
    const session = await getSession()
    
    if (!session || session.role !== 'admin') {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminNav activeTab="create" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* En-tête */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Création rapide</h1>
                    <p className="text-gray-600">Ajouter de nouveaux éléments au système</p>
                </div>

                {/* Formulaires de création */}
                <CreateForms />
            </div>
        </div>
    )
}