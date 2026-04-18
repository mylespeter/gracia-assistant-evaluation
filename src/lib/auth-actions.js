
// lib/auth-actions.js
'use server'

import { cookies } from 'next/headers'
import { verifyToken, loginUser as loginUserLib, registerUser as registerUserLib } from './auth'
import { supabase } from './supabase'

export async function getSession() {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    
    if (!token) return null
    
    // Vérifier et décoder le token
    const decoded = verifyToken(token)
    if (!decoded) return null
    
    try {
        // Récupérer les données complètes de l'utilisateur depuis la base
        const { data: user, error } = await supabase
            .from('users')
            .select(`
                id, 
                email, 
                full_name, 
                role, 
                promotion, 
                department_id, 
                filiere_id,
                credit, 
                profile_image, 
                matricule,
                department:departments(
                    id,
                    name,
                    faculty:faculties(id, name)
                ),
                filiere:filieres(
                    id,
                    name,
                    department:departments(
                        id,
                        name,
                        faculty:faculties(id, name)
                    )
                )
            `)
            .eq('id', decoded.id)
            .single()

        if (error || !user) {
            console.error('Erreur récupération utilisateur:', error)
            return decoded // Fallback sur les données du token
        }

        // Retourner l'utilisateur avec toutes ses données
        return {
            id: user.id,
            email: user.email,
            full_name: user.full_name,
            role: user.role,
            promotion: user.promotion,
            department_id: user.department_id,
            filiere_id: user.filiere_id,
            credit: user.credit,
            profile_image: user.profile_image,
            matricule: user.matricule,
            department: user.department,
            filiere: user.filiere
        }
    } catch (error) {
        console.error('Erreur getSession:', error)
        return decoded // Fallback
    }
}

export async function loginUser(formData) {
    const email = formData.get('email')
    const password = formData.get('password')
    
    const result = await loginUserLib(email, password)
    
    if (result.error) {
        return { error: result.error }
    }
    
    // Récupérer les données complètes de l'utilisateur depuis la base
    const { data: userData, error: userError } = await supabase
        .from('users')
        .select(`
            id, 
            email, 
            full_name, 
            role, 
            promotion, 
            department_id, 
            filiere_id,
            credit, 
            profile_image, 
            matricule,
            department:departments(
                id,
                name,
                faculty:faculties(id, name)
            ),
            filiere:filieres(
                id,
                name,
                department:departments(
                    id,
                    name,
                    faculty:faculties(id, name)
                )
            )
        `)
        .eq('id', result.user.id)
        .single()
    
    if (userError) {
        console.error('Erreur récupération données utilisateur:', userError)
    }
    
    const cookieStore = await cookies()
    cookieStore.set('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 jours
        path: '/',
    })
    
    // Retourner l'utilisateur avec toutes ses données
    return { 
        user: userData || result.user // Fallback si erreur
    }
}

export async function registerUser(formData) {
    const userData = {
        email: formData.get('email'),
        full_name: formData.get('full_name'),
        password: formData.get('password'),
        role: formData.get('role'),
    }
    
    // Pour les étudiants
    if (userData.role === 'student') {
        userData.matricule = formData.get('matricule')
        userData.promotion = formData.get('promotion')
        userData.department_id = formData.get('department_id') || null
        userData.filiere_id = formData.get('filiere_id') || null
    }
    // Pour les enseignants
    else if (userData.role === 'teacher') {
        userData.department_id = formData.get('department_id') || null
        userData.filiere_id = formData.get('filiere_id') || null
        userData.specialty = formData.get('specialty') || null
    }
    // Pour les administrateurs
    else if (userData.role === 'admin') {
        userData.department_id = formData.get('department_id') || null
        userData.position = formData.get('position') || null
    }
    
    const result = await registerUserLib(userData)
    
    if (result.error) {
        return { error: result.error }
    }
    
    // Récupérer les données complètes de l'utilisateur après inscription
    const { data: userDataComplete, error: userError } = await supabase
        .from('users')
        .select(`
            id, 
            email, 
            full_name, 
            role, 
            promotion, 
            department_id, 
            filiere_id,
            credit, 
            profile_image, 
            matricule,
            department:departments(
                id,
                name,
                faculty:faculties(id, name)
            ),
            filiere:filieres(
                id,
                name,
                department:departments(
                    id,
                    name,
                    faculty:faculties(id, name)
                )
            )
        `)
        .eq('id', result.user.id)
        .single()
    
    if (userError) {
        console.error('Erreur récupération données utilisateur après inscription:', userError)
    }
    
    const cookieStore = await cookies()
    cookieStore.set('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
    })
    
    return { 
        user: userDataComplete || result.user // Fallback si erreur
    }
}

export async function logout() {
    const cookieStore = await cookies()
    cookieStore.delete('token')
}

// Fonction utilitaire pour rafraîchir la session
export async function refreshSession() {
    const session = await getSession()
    return session
}

// Fonction pour mettre à jour le profil utilisateur
export async function updateUserProfile(userId, updateData) {
    try {
        const { data, error } = await supabase
            .from('users')
            .update(updateData)
            .eq('id', userId)
            .select(`
                id, 
                email, 
                full_name, 
                role, 
                promotion, 
                department_id, 
                filiere_id,
                credit, 
                profile_image, 
                matricule,
                department:departments(
                    id,
                    name,
                    faculty:faculties(id, name)
                ),
                filiere:filieres(
                    id,
                    name,
                    department:departments(
                        id,
                        name,
                        faculty:faculties(id, name)
                    )
                )
            `)
            .single()

        if (error) {
            console.error('Erreur mise à jour profil:', error)
            return { error: error.message }
        }

        return { user: data }
    } catch (error) {
        console.error('Erreur updateUserProfile:', error)
        return { error: 'Erreur lors de la mise à jour' }
    }
}



// lib/auth-actions.js

// Ajoutez l'import en haut du fichier
import bcrypt from 'bcryptjs'

// Fonction corrigée
export async function createUserOnly(userData) {
    try {
        // Vérifier que le mot de passe existe
        if (!userData.password) {
            return { error: 'Le mot de passe est requis' }
        }

        // Hasher le mot de passe - utilisation directe de bcrypt importé
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(userData.password, salt)
        
        // Préparer les données pour l'insertion
        const dbUserData = {
            email: userData.email,
            full_name: userData.full_name,
            password_hash: hashedPassword,
            role: userData.role,
            credit: userData.credit || 0,
            department_id: userData.department_id || null,
            filiere_id: userData.filiere_id || null
        }
        
        // Ajouter les champs spécifiques selon le rôle
        if (userData.role === 'student') {
            if (userData.matricule) dbUserData.matricule = userData.matricule
            if (userData.promotion) dbUserData.promotion = userData.promotion
        } else if (userData.role === 'teacher') {
            if (userData.specialty) dbUserData.specialty = userData.specialty
        } else if (userData.role === 'admin') {
            if (userData.position) dbUserData.position = userData.position
        }
        
        // Insérer l'utilisateur dans la base de données
        const { data, error } = await supabase
            .from('users')
            .insert([dbUserData])
            .select(`
                id, 
                email, 
                full_name, 
                role, 
                promotion, 
                department_id, 
                filiere_id,
                credit, 
                profile_image, 
                matricule,
                created_at,
                updated_at,
                department:departments(
                    id,
                    name,
                    faculty:faculties(id, name)
                ),
                filiere:filieres(
                    id,
                    name,
                    department:departments(
                        id,
                        name,
                        faculty:faculties(id, name)
                    )
                )
            `)
            .single()
        
        if (error) {
            console.error('Erreur création utilisateur:', error)
            
            if (error.code === '23505') {
                if (error.message.includes('email')) {
                    return { error: 'Cet email est déjà utilisé' }
                } else if (error.message.includes('matricule')) {
                    return { error: 'Ce matricule est déjà utilisé' }
                }
            }
            
            return { error: error.message }
        }
        
        return { user: data }
        
    } catch (error) {
        console.error('Erreur createUserOnly:', error)
        return { error: 'Erreur lors de la création de l\'utilisateur' }
    }
}