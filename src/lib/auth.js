//lib/auth.js
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { supabase } from './supabase'

const SECRET_KEY = process.env.SECRET_KEY || 'votre_secret_key_jwt_001001_undeplexanbsdj_change_it'

export async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10)
    return await bcrypt.hash(password, salt)
}

export async function verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword)
}

export function generateToken(user) {
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email, 
            role: user.role,
            full_name: user.full_name
        },
        SECRET_KEY,
        { expiresIn: '7d' }
    )
}

export function verifyToken(token) {
    try {
        return jwt.verify(token, SECRET_KEY)
    } catch {
        return null
    }
}

export async function loginUser(email, password) {
    const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single()

    if (error || !user) {
        return { error: 'Utilisateur non trouvé' }
    }

    const isValid = await verifyPassword(password, user.password_hash)
    if (!isValid) {
        return { error: 'Mot de passe incorrect' }
    }

    const token = generateToken(user)
    return { user, token }
}

export async function registerUser(userData) {
    const hashedPassword = await hashPassword(userData.password)
    
    const userToInsert = {
        email: userData.email,
        full_name: userData.full_name,
        password_hash: hashedPassword,
        role: userData.role,
        credit: 0.00
    }
    
    // Seulement pour les étudiants
    if (userData.role === 'student') {
        userToInsert.matricule = userData.matricule
        userToInsert.promotion = userData.promotion
        userToInsert.department_id = userData.department_id
    }
    // Pour les enseignants, seulement le département est optionnel
    else if (userData.role === 'teacher') {
        userToInsert.department_id = userData.department_id || null
    }
    
    const { data, error } = await supabase
        .from('users')
        .insert([userToInsert])
        .select()
        .single()

    if (error) {
        return { error: error.message }
    }

    const token = generateToken(data)
    return { user: data, token }
}

export async function updateUserProfile(userId, updates) {
    const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

    if (error) throw error
    return data
}

export async function uploadProfileImage(userId, file) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}.${fileExt}`
    
    const { data, error } = await supabase.storage
        .from('profiles')
        .upload(fileName, file, { upsert: true })
    
    if (error) throw error
    
    const { data: { publicUrl } } = supabase.storage
        .from('profiles')
        .getPublicUrl(fileName)
    
    await supabase
        .from('users')
        .update({ profile_image: publicUrl })
        .eq('id', userId)
    
    return publicUrl
}// lib/auth.js - Ajoutez ces fonctions à la fin

export async function getUserById(userId) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) return null
  return data
}

export async function getCurrentUserFromToken() {
  try {
    const cookies = parseCookies()
    const token = cookies.user ? JSON.parse(cookies.user).token : null
    
    if (!token) return null
    
    const decoded = verifyToken(token)
    if (!decoded) return null
    
    return await getUserById(decoded.id)
  } catch {
    return null
  }
}

// Fonction utilitaire pour parser les cookies
function parseCookies() {
  const cookies = {}
  if (typeof document !== 'undefined') {
    document.cookie.split(';').forEach(cookie => {
      const [key, value] = cookie.trim().split('=')
      cookies[key] = decodeURIComponent(value)
    })
  }
  return cookies
}