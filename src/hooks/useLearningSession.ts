
// // // hooks/useLearningSession.ts - Version complète avec crédits

// // import { useState, useEffect, useCallback } from 'react'
// // import { RAGService, EnrichedDocumentChunk } from '@/services/ragService'
// // import { LLMService } from '@/services/llmService'
// // import { supabase } from '@/lib/supabase'
// // import { creditService } from '@/services/creditService' // ← AJOUTÉ

// // // Types (inchangés)
// // interface CoursInfo {
// //   id: string
// //   titre: string
// //   description?: string | null
// //   model_preference?: string 
// //   professeur: {
// //     id: string
// //     full_name: string | null
// //     email: string
// //     profile_image: string | null
// //   } | null
// // }

// // interface Message {
// //   role: 'user' | 'assistant'
// //   content: string
// //   created_at: string
// //   hasDocuments?: boolean
// //   hasRelevantChunks?: boolean
// //   documentsCount?: number
// //   hasNoteProfesseur?: boolean
// //   imageUrl?: string
// //   imagePrompt?: string
// // }

// // interface SessionContext {
// //   documents_count: number
// //   has_documents: boolean
// //   available_topics: string[]
// //   has_note_professeur: boolean
// // }

// // type SessionType = 'evaluation' | 'apprentissage' | 'conseil'

// // export function useLearningSession(
// //   userId: string,
// //   coursId: string | null,
// //   sessionType: SessionType,
// //   userFullName: string = ''
// // ) {
// //   const [messages, setMessages] = useState<Message[]>([])
// //   const [loading, setLoading] = useState<boolean>(false)
// //   const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false)
// //   const [error, setError] = useState<string | null>(null)
// //   const [sessionId, setSessionId] = useState<string | null>(null)
// //   const [coursInfo, setCoursInfo] = useState<CoursInfo | null>(null)
// //   const [availableTopics, setAvailableTopics] = useState<string[]>([])
// //   const [documentsCount, setDocumentsCount] = useState<number>(0)
// //   const [hasDocuments, setHasDocuments] = useState<boolean>(false)
// //   const [noteProfesseur, setNoteProfesseur] = useState<string | null>(null)
  
// //   // État pour les crédits
// //   const [userCredits, setUserCredits] = useState<number>(0)
  
// //   const userPrenom: string = userFullName?.split(' ')[0] || 'cher étudiant'

// //   // Charger les crédits au démarrage
// //   useEffect(() => {
// //     if (userId) {
// //       creditService.getBalance(userId).then(setUserCredits)
// //     }
// //   }, [userId])

// //   // Récupérer la note du professeur (inchangé)
// //   const fetchCoursNote = useCallback(async (): Promise<void> => {
// //     if (!coursId) return

// //     try {
// //       const { data, error } = await supabase
// //         .from('cours_notes')
// //         .select('note')
// //         .eq('cours_id', coursId)
// //         .maybeSingle()

// //       if (error) {
// //         console.error('Erreur lors de la récupération de la note:', error)
// //         setNoteProfesseur(null)
// //         return
// //       }
      
// //       if (data?.note) {
// //         console.log('✅ Note du professeur récupérée')
// //         setNoteProfesseur(data.note)
// //       } else {
// //         setNoteProfesseur(null)
// //       }
// //     } catch (error) {
// //       console.error('Erreur dans fetchCoursNote:', error)
// //       setNoteProfesseur(null)
// //     }
// //   }, [coursId])

// //   // Récupérer les informations du cours (inchangé)
// //   const fetchCoursInfo = useCallback(async (): Promise<void> => {
// //     if (!coursId) return
    
// //     const { data, error } = await supabase
// //       .from('cours')
// //       .select(`
// //         *,
// //         professeur:users!cours_user_id_fkey (
// //           id,
// //           full_name,
// //           email,
// //           profile_image
// //         )
// //       `)
// //       .eq('id', coursId)
// //       .single()

// //     if (!error && data) {
// //       setCoursInfo(data as CoursInfo)
      
// //       const { count, error: countError } = await supabase
// //         .from('documents')
// //         .select('*', { count: 'exact', head: true })
// //         .eq('cours_id', coursId)
      
// //       if (!countError) {
// //         setDocumentsCount(count || 0)
// //         setHasDocuments((count || 0) > 0)
// //       }
// //     }
// //   }, [coursId])

// //   // Extraire les sujets disponibles (inchangé)
// //   const fetchAvailableTopics = useCallback(async (): Promise<void> => {
// //     if (!coursId) return
    
// //     try {
// //       const { data: chunks } = await supabase
// //         .from('document_chunks')
// //         .select('content_chunk')
// //         .eq('cours_id', coursId)
// //         .limit(20)

// //       if (chunks && chunks.length > 0) {
// //         const topics = new Set<string>()
// //         const commonTopics: string[] = [
// //           'introduction', 'définition', 'concept', 'principe', 'méthode',
// //           'exemple', 'application', 'théorie', 'pratique', 'analyse'
// //         ]
        
// //         chunks.forEach((chunk: { content_chunk: string }) => {
// //           const content = chunk.content_chunk.toLowerCase()
// //           commonTopics.forEach(topic => {
// //             if (content.includes(topic)) {
// //               topics.add(topic)
// //             }
// //           })
// //         })
        
// //         setAvailableTopics(Array.from(topics).slice(0, 10))
// //       }
// //     } catch (error) {
// //       console.error('Erreur extraction sujets:', error)
// //       setAvailableTopics([])
// //     }
// //   }, [coursId])

// //   useEffect(() => {
// //     if (coursId) {
// //       fetchCoursInfo()
// //       fetchAvailableTopics()
// //       fetchCoursNote()
// //     }
// //   }, [coursId, fetchCoursInfo, fetchAvailableTopics, fetchCoursNote])

// //   const createSession = useCallback(async (): Promise<string | null> => {
// //     const { data, error } = await supabase
// //       .from('learning_sessions')
// //       .insert({
// //         user_id: userId,
// //         cours_id: coursId,
// //         session_type: sessionType,
// //         is_active: true,
// //         context: {
// //           documents_count: documentsCount,
// //           has_documents: hasDocuments,
// //           available_topics: availableTopics,
// //           has_note_professeur: !!noteProfesseur
// //         } as SessionContext
// //       })
// //       .select()
// //       .single()

// //     if (error) {
// //       console.error('Erreur création session:', error)
// //       return null
// //     }

// //     setSessionId(data.id)
// //     return data.id
// //   }, [userId, coursId, sessionType, documentsCount, hasDocuments, availableTopics, noteProfesseur])

// //   const buildImageContext = useCallback(async (query: string): Promise<string> => {
// //     if (!coursId) return ''
    
// //     const relevantChunks = await RAGService.searchRelevantChunks(coursId, query, 5)
    
// //     let imageContext = ''
    
// //     if (relevantChunks && relevantChunks.length > 0) {
// //       const concepts = RAGService.extractKeyConcepts(relevantChunks)
// //       const keywords = RAGService.extractKeywords(relevantChunks)
      
// //       imageContext = `
// // Contexte du cours "${coursInfo?.titre || 'ce cours'}" :

// // Concepts clés identifiés dans les documents :
// // ${concepts.map(c => `• ${c}`).join('\n')}

// // Mots-clés importants : ${keywords.join(', ')}

// // Extraits pertinents des documents :
// // ${relevantChunks.slice(0, 3).map(c => `- ${c.content_chunk.substring(0, 200)}...`).join('\n')}
// // `
// //     } else {
// //       const docsSummary = await RAGService.getDocumentsSummary(coursId)
// //       if (docsSummary.count > 0) {
// //         imageContext = `
// // Contexte du cours "${coursInfo?.titre || 'ce cours'}" :
// // Documents disponibles : ${docsSummary.list.map(d => d.name).join(', ')}
// // `
// //       }
// //     }
    
// //     if (noteProfesseur) {
// //       imageContext += `\nNote du professeur (pour contextualiser) : ${noteProfesseur.substring(0, 300)}`
// //     }
    
// //     return imageContext
// //   }, [coursId, coursInfo, noteProfesseur])

// //   // ========== SEND MESSAGE AVEC CRÉDITS ==========
// //   const sendMessage = useCallback(async (query: string): Promise<void> => {
// //     if (!query.trim()) return

// //     // Vérifier le type de requête
// //     const isImageRequest = LLMService.shouldGenerateImage(query)
// //     const creditType = isImageRequest ? 'image' : 'message'
    
// //     // 1. VÉRIFIER LES CRÉDITS AVANT TOUT
// //     const hasCredits = await creditService.checkCredits(userId, creditType)
    
// //     if (!hasCredits) {
// //       setError('❌ Crédits insuffisants. Vous avez besoin de crédits pour continuer.')
// //       return
// //     }

// //     let currentSessionId = sessionId
// //     if (!currentSessionId) {
// //       currentSessionId = await createSession()
// //       if (!currentSessionId) {
// //         setError('Impossible de créer la session')
// //         return
// //       }
// //     }
    
// //     console.log('🔍 Requête:', query)
// //     console.log('📸 Demande d\'image:', isImageRequest)
// //     console.log('💰 Crédits actuels:', userCredits)
    
// //     const userMessage: Message = {
// //       role: 'user',
// //       content: query,
// //       created_at: new Date().toISOString()
// //     }
// //     setMessages(prev => [...prev, userMessage])
    
// //     await supabase.from('session_messages').insert({
// //       session_id: currentSessionId,
// //       role: 'user',
// //       content: query
// //     })

// //     if (isImageRequest) {
// //       setIsGeneratingImage(true)
// //     } else {
// //       setLoading(true)
// //     }
// //     setError(null)

// //     try {
// //       if (isImageRequest) {
// //         // GÉNÉRATION D'IMAGE
// //         console.log('🎨 Début génération image...')
        
// //         const imageContext = await buildImageContext(query)
// //         const basePrompt = LLMService.extractImagePrompt(query)
// //         const enrichedPrompt = LLMService.enrichPromptWithContext(basePrompt, imageContext)
        
// //         const imageResult = await LLMService.generateImage(
// //           enrichedPrompt,
// //           coursInfo?.titre
// //         )
        
// //         if (imageResult.success && imageResult.imageUrl) {
// //           // 2. CONSOMMER LES CRÉDITS APRÈS SUCCÈS
// //           const consumed = await creditService.consumeCredits(userId, 'image')
          
// //           if (consumed) {
// //             // Mettre à jour le solde local
// //             const newBalance = await creditService.getBalance(userId)
// //             setUserCredits(newBalance)
// //             console.log('✅ Crédits consommés, nouveau solde:', newBalance)
// //           }
          
// //           console.log('✅ Image générée avec', imageResult.modelUsed)
          
// //           const assistantMessage: Message = {
// //             role: 'assistant',
// //             content: `✅ Voici une illustration générée à partir du contenu du cours "${coursInfo?.titre || ''}" : "${basePrompt}"`,
// //             created_at: new Date().toISOString(),
// //             imageUrl: imageResult.imageUrl,
// //             imagePrompt: basePrompt
// //           }
          
// //           setMessages(prev => [...prev, assistantMessage])
          
// //           await supabase.from('session_messages').insert({
// //             session_id: currentSessionId,
// //             role: 'assistant',
// //             content: assistantMessage.content,
// //             metadata: {
// //               imageUrl: imageResult.imageUrl,
// //               imagePrompt: basePrompt,
// //               enrichedPrompt: enrichedPrompt,
// //               modelUsed: imageResult.modelUsed,
// //               hasContext: !!imageContext
// //             }
// //           })
// //         } else {
// //           // PAS DE CONSOMMATION EN CAS D'ERREUR
// //           const errorMessage: Message = {
// //             role: 'assistant',
// //             content: `❌ Désolé, je n'ai pas pu générer l'image. ${imageResult.error || 'Service temporairement indisponible.'}\n\n💡 Essayez avec un prompt différent.`,
// //             created_at: new Date().toISOString()
// //           }
// //           setMessages(prev => [...prev, errorMessage])
          
// //           await supabase.from('session_messages').insert({
// //             session_id: currentSessionId,
// //             role: 'assistant',
// //             content: errorMessage.content,
// //             metadata: { error: imageResult.error }
// //           })
// //         }
        
// //       } else {
// //         // RÉPONSE TEXTUELLE
// //         const docsSummary = await RAGService.getDocumentsSummary(coursId!)
// //         console.log('📊 Documents disponibles:', docsSummary.count)
        
// //         let chunks: EnrichedDocumentChunk[] = await RAGService.searchRelevantChunks(coursId!, query, 15)
        
// //         if ((!chunks || chunks.length === 0) && docsSummary.count > 0) {
// //           console.log('⚠️ Aucun chunk pertinent, récupération échantillon')
// //           chunks = await RAGService.getAllChunks(coursId!, 10)
// //         }
        
// //         const hasRelevantChunks = chunks && chunks.length > 0
        
// //         let context = ''
// //         if (hasRelevantChunks) {
// //           context = RAGService.formatChunksForContext(chunks)
// //         } else {
// //           context = "Aucun document pertinent trouvé."
// //         }
        
// //         const metadata = {
// //           coursTitre: coursInfo?.titre || 'le cours',
// //           professeurNom: coursInfo?.professeur?.full_name || 'votre professeur',
// //           etudiantNom: userId,
// //           etudiantPrenom: userPrenom,
// //           documentsDisponibles: docsSummary.count,
// //           hasDocuments: docsSummary.count > 0,
// //           hasRelevantChunks: hasRelevantChunks,
// //           documentsList: docsSummary.list.map(doc => doc.name).join(', '),
// //           availableTopics: availableTopics,
// //           noteProfesseur: noteProfesseur,
// //           modelPreference: coursInfo?.model_preference,
// //           documentsUtilises: chunks.map(chunk => ({
// //             source: chunk.doc_id,
// //             nom_fichier: chunk.file_name || chunk.document_info?.file_name || 'Document',
// //             extrait: chunk.content_chunk?.substring(0, 200) || ''
// //           }))
// //         }

// //         const assistantMessage = await LLMService.generateStreamingResponse(
// //           sessionType,
// //           query,
// //           context,
// //           messages.map(m => ({ role: m.role, content: m.content })),
// //           metadata,
// //           (partialContent: string) => {
// //             setMessages(prev => {
// //               const newMessages = [...prev]
// //               const lastMessage = newMessages[newMessages.length - 1]
              
// //               if (lastMessage?.role === 'assistant') {
// //                 lastMessage.content = partialContent
// //               } else {
// //                 newMessages.push({
// //                   role: 'assistant',
// //                   content: partialContent,
// //                   created_at: new Date().toISOString(),
// //                   hasDocuments: docsSummary.count > 0,
// //                   hasRelevantChunks: hasRelevantChunks,
// //                   documentsCount: docsSummary.count,
// //                   hasNoteProfesseur: !!noteProfesseur
// //                 })
// //               }
              
// //               return newMessages
// //             })
// //           }
// //         )

// //         // 2. CONSOMMER LES CRÉDITS APRÈS SUCCÈS
// //         const consumed = await creditService.consumeCredits(userId, 'message')
        
// //         if (consumed) {
// //           // Mettre à jour le solde local
// //           const newBalance = await creditService.getBalance(userId)
// //           setUserCredits(newBalance)
// //           console.log('✅ Crédits consommés, nouveau solde:', newBalance)
// //         }

// //         await supabase.from('session_messages').insert({
// //           session_id: currentSessionId,
// //           role: 'assistant',
// //           content: assistantMessage
// //         })
// //       }
      
// //       await supabase
// //         .from('learning_sessions')
// //         .update({ last_activity: new Date().toISOString() })
// //         .eq('id', currentSessionId)
      
// //     } catch (err) {
// //       console.error('❌ Erreur:', err)
// //       setError('Une erreur est survenue. Veuillez réessayer.')
// //       // PAS DE CONSOMMATION DE CRÉDITS EN CAS D'ERREUR
// //     } finally {
// //       setLoading(false)
// //       setIsGeneratingImage(false)
// //     }
// //   }, [coursId, sessionId, sessionType, messages, createSession, coursInfo, availableTopics, userPrenom, noteProfesseur, buildImageContext, userId, userCredits])

// //   const endSession = useCallback(async (): Promise<void> => {
// //     if (sessionId) {
// //       await supabase
// //         .from('learning_sessions')
// //         .update({ 
// //           ended_at: new Date().toISOString(),
// //           is_active: false 
// //         })
// //         .eq('id', sessionId)
      
// //       setSessionId(null)
// //       setMessages([])
// //     }
// //   }, [sessionId])

// //   return {
// //     messages,
// //     loading,
// //     isGeneratingImage,
// //     error,
// //     sendMessage,
// //     endSession,
// //     coursInfo,
// //     hasDocuments,
// //     documentsCount,
// //     availableTopics,
// //     noteProfesseur,
// //     userCredits  // ← EXPOSER LES CRÉDITS
// //   }
// // }

// // hooks/useLearningSession.ts - Version SANS crédits

// import { useState, useEffect, useCallback } from 'react'
// import { RAGService, EnrichedDocumentChunk } from '@/services/ragService'
// import { LLMService } from '@/services/llmService'
// import { supabase } from '@/lib/supabase'

// // Types (inchangés)
// interface CoursInfo {
//   id: string
//   titre: string
//   description?: string | null
//   model_preference?: string 
//   professeur: {
//     id: string
//     full_name: string | null
//     email: string
//     profile_image: string | null
//   } | null
// }

// interface Message {
//   role: 'user' | 'assistant'
//   content: string
//   created_at: string
//   hasDocuments?: boolean
//   hasRelevantChunks?: boolean
//   documentsCount?: number
//   hasNoteProfesseur?: boolean
//   imageUrl?: string
//   imagePrompt?: string
// }

// interface SessionContext {
//   documents_count: number
//   has_documents: boolean
//   available_topics: string[]
//   has_note_professeur: boolean
// }

// type SessionType = 'evaluation' | 'apprentissage' | 'conseil'

// export function useLearningSession(
//   userId: string,
//   coursId: string | null,
//   sessionType: SessionType,
//   userFullName: string = ''
// ) {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [loading, setLoading] = useState<boolean>(false)
//   const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false)
//   const [error, setError] = useState<string | null>(null)
//   const [sessionId, setSessionId] = useState<string | null>(null)
//   const [coursInfo, setCoursInfo] = useState<CoursInfo | null>(null)
//   const [availableTopics, setAvailableTopics] = useState<string[]>([])
//   const [documentsCount, setDocumentsCount] = useState<number>(0)
//   const [hasDocuments, setHasDocuments] = useState<boolean>(false)
//   const [noteProfesseur, setNoteProfesseur] = useState<string | null>(null)
  
//   const userPrenom: string = userFullName?.split(' ')[0] || 'cher étudiant'

//   // Récupérer la note du professeur
//   const fetchCoursNote = useCallback(async (): Promise<void> => {
//     if (!coursId) return

//     try {
//       const { data, error } = await supabase
//         .from('cours_notes')
//         .select('note')
//         .eq('cours_id', coursId)
//         .maybeSingle()

//       if (error) {
//         console.error('Erreur lors de la récupération de la note:', error)
//         setNoteProfesseur(null)
//         return
//       }
      
//       if (data?.note) {
//         console.log('✅ Note du professeur récupérée')
//         setNoteProfesseur(data.note)
//       } else {
//         setNoteProfesseur(null)
//       }
//     } catch (error) {
//       console.error('Erreur dans fetchCoursNote:', error)
//       setNoteProfesseur(null)
//     }
//   }, [coursId])

//   // Récupérer les informations du cours
//   const fetchCoursInfo = useCallback(async (): Promise<void> => {
//     if (!coursId) return
    
//     const { data, error } = await supabase
//       .from('cours')
//       .select(`
//         *,
//         professeur:users!cours_user_id_fkey (
//           id,
//           full_name,
//           email,
//           profile_image
//         )
//       `)
//       .eq('id', coursId)
//       .single()

//     if (!error && data) {
//       setCoursInfo(data as CoursInfo)
      
//       const { count, error: countError } = await supabase
//         .from('documents')
//         .select('*', { count: 'exact', head: true })
//         .eq('cours_id', coursId)
      
//       if (!countError) {
//         setDocumentsCount(count || 0)
//         setHasDocuments((count || 0) > 0)
//       }
//     }
//   }, [coursId])

//   // Extraire les sujets disponibles
//   const fetchAvailableTopics = useCallback(async (): Promise<void> => {
//     if (!coursId) return
    
//     try {
//       const { data: chunks } = await supabase
//         .from('document_chunks')
//         .select('content_chunk')
//         .eq('cours_id', coursId)
//         .limit(20)

//       if (chunks && chunks.length > 0) {
//         const topics = new Set<string>()
//         const commonTopics: string[] = [
//           'introduction', 'définition', 'concept', 'principe', 'méthode',
//           'exemple', 'application', 'théorie', 'pratique', 'analyse'
//         ]
        
//         chunks.forEach((chunk: { content_chunk: string }) => {
//           const content = chunk.content_chunk.toLowerCase()
//           commonTopics.forEach(topic => {
//             if (content.includes(topic)) {
//               topics.add(topic)
//             }
//           })
//         })
        
//         setAvailableTopics(Array.from(topics).slice(0, 10))
//       }
//     } catch (error) {
//       console.error('Erreur extraction sujets:', error)
//       setAvailableTopics([])
//     }
//   }, [coursId])

//   useEffect(() => {
//     if (coursId) {
//       fetchCoursInfo()
//       fetchAvailableTopics()
//       fetchCoursNote()
//     }
//   }, [coursId, fetchCoursInfo, fetchAvailableTopics, fetchCoursNote])

//   const createSession = useCallback(async (): Promise<string | null> => {
//     const { data, error } = await supabase
//       .from('learning_sessions')
//       .insert({
//         user_id: userId,
//         cours_id: coursId,
//         session_type: sessionType,
//         is_active: true,
//         context: {
//           documents_count: documentsCount,
//           has_documents: hasDocuments,
//           available_topics: availableTopics,
//           has_note_professeur: !!noteProfesseur
//         } as SessionContext
//       })
//       .select()
//       .single()

//     if (error) {
//       console.error('Erreur création session:', error)
//       return null
//     }

//     setSessionId(data.id)
//     return data.id
//   }, [userId, coursId, sessionType, documentsCount, hasDocuments, availableTopics, noteProfesseur])

//   const buildImageContext = useCallback(async (query: string): Promise<string> => {
//     if (!coursId) return ''
    
//     const relevantChunks = await RAGService.searchRelevantChunks(coursId, query, 5)
    
//     let imageContext = ''
    
//     if (relevantChunks && relevantChunks.length > 0) {
//       const concepts = RAGService.extractKeyConcepts(relevantChunks)
//       const keywords = RAGService.extractKeywords(relevantChunks)
      
//       imageContext = `
// Contexte du cours "${coursInfo?.titre || 'ce cours'}" :

// Concepts clés identifiés dans les documents :
// ${concepts.map(c => `• ${c}`).join('\n')}

// Mots-clés importants : ${keywords.join(', ')}

// Extraits pertinents des documents :
// ${relevantChunks.slice(0, 3).map(c => `- ${c.content_chunk.substring(0, 200)}...`).join('\n')}
// `
//     } else {
//       const docsSummary = await RAGService.getDocumentsSummary(coursId)
//       if (docsSummary.count > 0) {
//         imageContext = `
// Contexte du cours "${coursInfo?.titre || 'ce cours'}" :
// Documents disponibles : ${docsSummary.list.map(d => d.name).join(', ')}
// `
//       }
//     }
    
//     if (noteProfesseur) {
//       imageContext += `\nNote du professeur (pour contextualiser) : ${noteProfesseur.substring(0, 300)}`
//     }
    
//     return imageContext
//   }, [coursId, coursInfo, noteProfesseur])

//   // ========== SEND MESSAGE SANS VÉRIFICATION DE CRÉDITS ==========
//   const sendMessage = useCallback(async (query: string): Promise<void> => {
//     if (!query.trim()) return

//     const isImageRequest = LLMService.shouldGenerateImage(query)

//     let currentSessionId = sessionId
//     if (!currentSessionId) {
//       currentSessionId = await createSession()
//       if (!currentSessionId) {
//         setError('Impossible de créer la session')
//         return
//       }
//     }
    
//     console.log('🔍 Requête:', query)
//     console.log('📸 Demande d\'image:', isImageRequest)
    
//     const userMessage: Message = {
//       role: 'user',
//       content: query,
//       created_at: new Date().toISOString()
//     }
//     setMessages(prev => [...prev, userMessage])
    
//     await supabase.from('session_messages').insert({
//       session_id: currentSessionId,
//       role: 'user',
//       content: query
//     })

//     if (isImageRequest) {
//       setIsGeneratingImage(true)
//     } else {
//       setLoading(true)
//     }
//     setError(null)

//     try {
//       if (isImageRequest) {
//         // GÉNÉRATION D'IMAGE
//         console.log('🎨 Début génération image...')
        
//         const imageContext = await buildImageContext(query)
//         const basePrompt = LLMService.extractImagePrompt(query)
//         const enrichedPrompt = LLMService.enrichPromptWithContext(basePrompt, imageContext)
        
//         const imageResult = await LLMService.generateImage(
//           enrichedPrompt,
//           coursInfo?.titre
//         )
        
//         if (imageResult.success && imageResult.imageUrl) {
//           console.log('✅ Image générée avec', imageResult.modelUsed)
          
//           const assistantMessage: Message = {
//             role: 'assistant',
//             content: `✅ Voici une illustration générée à partir du contenu du cours "${coursInfo?.titre || ''}" : "${basePrompt}"`,
//             created_at: new Date().toISOString(),
//             imageUrl: imageResult.imageUrl,
//             imagePrompt: basePrompt
//           }
          
//           setMessages(prev => [...prev, assistantMessage])
          
//           await supabase.from('session_messages').insert({
//             session_id: currentSessionId,
//             role: 'assistant',
//             content: assistantMessage.content,
//             metadata: {
//               imageUrl: imageResult.imageUrl,
//               imagePrompt: basePrompt,
//               enrichedPrompt: enrichedPrompt,
//               modelUsed: imageResult.modelUsed,
//               hasContext: !!imageContext
//             }
//           })
//         } else {
//           const errorMessage: Message = {
//             role: 'assistant',
//             content: `❌ Désolé, je n'ai pas pu générer l'image. ${imageResult.error || 'Service temporairement indisponible.'}\n\n💡 Essayez avec un prompt différent.`,
//             created_at: new Date().toISOString()
//           }
//           setMessages(prev => [...prev, errorMessage])
          
//           await supabase.from('session_messages').insert({
//             session_id: currentSessionId,
//             role: 'assistant',
//             content: errorMessage.content,
//             metadata: { error: imageResult.error }
//           })
//         }
        
//       } else {
//         // RÉPONSE TEXTUELLE
//         const docsSummary = await RAGService.getDocumentsSummary(coursId!)
//         console.log('📊 Documents disponibles:', docsSummary.count)
        
//         let chunks: EnrichedDocumentChunk[] = await RAGService.searchRelevantChunks(coursId!, query, 15)
        
//         if ((!chunks || chunks.length === 0) && docsSummary.count > 0) {
//           console.log('⚠️ Aucun chunk pertinent, récupération échantillon')
//           chunks = await RAGService.getAllChunks(coursId!, 10)
//         }
        
//         const hasRelevantChunks = chunks && chunks.length > 0
        
//         let context = ''
//         if (hasRelevantChunks) {
//           context = RAGService.formatChunksForContext(chunks)
//         } else {
//           context = "Aucun document pertinent trouvé."
//         }
        
//         const metadata = {
//           coursTitre: coursInfo?.titre || 'le cours',
//           professeurNom: coursInfo?.professeur?.full_name || 'votre professeur',
//           etudiantNom: userId,
//           etudiantPrenom: userPrenom,
//           documentsDisponibles: docsSummary.count,
//           hasDocuments: docsSummary.count > 0,
//           hasRelevantChunks: hasRelevantChunks,
//           documentsList: docsSummary.list.map(doc => doc.name).join(', '),
//           availableTopics: availableTopics,
//           noteProfesseur: noteProfesseur,
//           modelPreference: coursInfo?.model_preference,
//           documentsUtilises: chunks.map(chunk => ({
//             source: chunk.doc_id,
//             nom_fichier: chunk.file_name || chunk.document_info?.file_name || 'Document',
//             extrait: chunk.content_chunk?.substring(0, 200) || ''
//           }))
//         }

//         const assistantMessage = await LLMService.generateStreamingResponse(
//           sessionType,
//           query,
//           context,
//           messages.map(m => ({ role: m.role, content: m.content })),
//           metadata,
//           (partialContent: string) => {
//             setMessages(prev => {
//               const newMessages = [...prev]
//               const lastMessage = newMessages[newMessages.length - 1]
              
//               if (lastMessage?.role === 'assistant') {
//                 lastMessage.content = partialContent
//               } else {
//                 newMessages.push({
//                   role: 'assistant',
//                   content: partialContent,
//                   created_at: new Date().toISOString(),
//                   hasDocuments: docsSummary.count > 0,
//                   hasRelevantChunks: hasRelevantChunks,
//                   documentsCount: docsSummary.count,
//                   hasNoteProfesseur: !!noteProfesseur
//                 })
//               }
              
//               return newMessages
//             })
//           }
//         )

//         await supabase.from('session_messages').insert({
//           session_id: currentSessionId,
//           role: 'assistant',
//           content: assistantMessage
//         })
//       }
      
//       await supabase
//         .from('learning_sessions')
//         .update({ last_activity: new Date().toISOString() })
//         .eq('id', currentSessionId)
      
//     } catch (err) {
//       console.error('❌ Erreur:', err)
//       setError('Une erreur est survenue. Veuillez réessayer.')
//     } finally {
//       setLoading(false)
//       setIsGeneratingImage(false)
//     }
//   }, [coursId, sessionId, sessionType, messages, createSession, coursInfo, availableTopics, userPrenom, noteProfesseur, buildImageContext, userId])

//   const endSession = useCallback(async (): Promise<void> => {
//     if (sessionId) {
//       await supabase
//         .from('learning_sessions')
//         .update({ 
//           ended_at: new Date().toISOString(),
//           is_active: false 
//         })
//         .eq('id', sessionId)
      
//       setSessionId(null)
//       setMessages([])
//     }
//   }, [sessionId])

//   return {
//     messages,
//     loading,
//     isGeneratingImage,
//     error,
//     sendMessage,
//     endSession,
//     coursInfo,
//     hasDocuments,
//     documentsCount,
//     availableTopics,
//     noteProfesseur
//     // userCredits est supprimé du retour
//   }
// }

// hooks/useLearningSession.js
import { useState, useEffect, useCallback } from 'react'
import { RAGService, EnrichedDocumentChunk } from '@/services/ragService'
import { LLMService } from '@/services/llmService'
import { supabase } from '@/lib/supabase'

// Types
interface CoursInfo {
  id: string
  titre: string
  description?: string | null
  model_preference?: string 
  professeur: {
    id: string
    full_name: string | null
    email: string
    profile_image: string | null
  } | null
}

interface Message {
  role: 'user' | 'assistant'
  content: string
  created_at: string
  hasDocuments?: boolean
  hasRelevantChunks?: boolean
  documentsCount?: number
  hasNoteProfesseur?: boolean
  imageUrl?: string
  imagePrompt?: string
}

interface SessionContext {
  documents_count: number
  has_documents: boolean
  available_topics: string[]
  has_note_professeur: boolean
}

type SessionType = 'evaluation' | 'apprentissage' | 'conseil'

export function useLearningSession(
  userId: string,
  coursId: string | null,
  sessionType: SessionType,
  userFullName: string = '',
  studentModelPreference?: string | null  // ← NOUVEAU PARAMÈTRE
) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [coursInfo, setCoursInfo] = useState<CoursInfo | null>(null)
  const [availableTopics, setAvailableTopics] = useState<string[]>([])
  const [documentsCount, setDocumentsCount] = useState<number>(0)
  const [hasDocuments, setHasDocuments] = useState<boolean>(false)
  const [noteProfesseur, setNoteProfesseur] = useState<string | null>(null)
  
  const userPrenom: string = userFullName?.split(' ')[0] || 'cher étudiant'

  // Récupérer la note du professeur
  const fetchCoursNote = useCallback(async (): Promise<void> => {
    if (!coursId) return

    try {
      const { data, error } = await supabase
        .from('cours_notes')
        .select('note')
        .eq('cours_id', coursId)
        .maybeSingle()

      if (error) {
        console.error('Erreur lors de la récupération de la note:', error)
        setNoteProfesseur(null)
        return
      }
      
      if (data?.note) {
        console.log('✅ Note du professeur récupérée')
        setNoteProfesseur(data.note)
      } else {
        setNoteProfesseur(null)
      }
    } catch (error) {
      console.error('Erreur dans fetchCoursNote:', error)
      setNoteProfesseur(null)
    }
  }, [coursId])

  // Récupérer les informations du cours
  const fetchCoursInfo = useCallback(async (): Promise<void> => {
    if (!coursId) return
    
    const { data, error } = await supabase
      .from('cours')
      .select(`
        *,
        professeur:users!cours_user_id_fkey (
          id,
          full_name,
          email,
          profile_image
        )
      `)
      .eq('id', coursId)
      .single()

    if (!error && data) {
      setCoursInfo(data as CoursInfo)
      
      const { count, error: countError } = await supabase
        .from('documents')
        .select('*', { count: 'exact', head: true })
        .eq('cours_id', coursId)
      
      if (!countError) {
        setDocumentsCount(count || 0)
        setHasDocuments((count || 0) > 0)
      }
    }
  }, [coursId])

  // Extraire les sujets disponibles
  const fetchAvailableTopics = useCallback(async (): Promise<void> => {
    if (!coursId) return
    
    try {
      const { data: chunks } = await supabase
        .from('document_chunks')
        .select('content_chunk')
        .eq('cours_id', coursId)
        .limit(20)

      if (chunks && chunks.length > 0) {
        const topics = new Set<string>()
        const commonTopics: string[] = [
          'introduction', 'définition', 'concept', 'principe', 'méthode',
          'exemple', 'application', 'théorie', 'pratique', 'analyse'
        ]
        
        chunks.forEach((chunk: { content_chunk: string }) => {
          const content = chunk.content_chunk.toLowerCase()
          commonTopics.forEach(topic => {
            if (content.includes(topic)) {
              topics.add(topic)
            }
          })
        })
        
        setAvailableTopics(Array.from(topics).slice(0, 10))
      }
    } catch (error) {
      console.error('Erreur extraction sujets:', error)
      setAvailableTopics([])
    }
  }, [coursId])

  useEffect(() => {
    if (coursId) {
      fetchCoursInfo()
      fetchAvailableTopics()
      fetchCoursNote()
    }
  }, [coursId, fetchCoursInfo, fetchAvailableTopics, fetchCoursNote])

  const createSession = useCallback(async (): Promise<string | null> => {
    const { data, error } = await supabase
      .from('learning_sessions')
      .insert({
        user_id: userId,
        cours_id: coursId,
        session_type: sessionType,
        is_active: true,
        context: {
          documents_count: documentsCount,
          has_documents: hasDocuments,
          available_topics: availableTopics,
          has_note_professeur: !!noteProfesseur
        } as SessionContext
      })
      .select()
      .single()

    if (error) {
      console.error('Erreur création session:', error)
      return null
    }

    setSessionId(data.id)
    return data.id
  }, [userId, coursId, sessionType, documentsCount, hasDocuments, availableTopics, noteProfesseur])

  const buildImageContext = useCallback(async (query: string): Promise<string> => {
    if (!coursId) return ''
    
    const relevantChunks = await RAGService.searchRelevantChunks(coursId, query, 5)
    
    let imageContext = ''
    
    if (relevantChunks && relevantChunks.length > 0) {
      const concepts = RAGService.extractKeyConcepts(relevantChunks)
      const keywords = RAGService.extractKeywords(relevantChunks)
      
      imageContext = `
Contexte du cours "${coursInfo?.titre || 'ce cours'}" :

Concepts clés identifiés dans les documents :
${concepts.map(c => `• ${c}`).join('\n')}

Mots-clés importants : ${keywords.join(', ')}

Extraits pertinents des documents :
${relevantChunks.slice(0, 3).map(c => `- ${c.content_chunk.substring(0, 200)}...`).join('\n')}
`
    } else {
      const docsSummary = await RAGService.getDocumentsSummary(coursId)
      if (docsSummary.count > 0) {
        imageContext = `
Contexte du cours "${coursInfo?.titre || 'ce cours'}" :
Documents disponibles : ${docsSummary.list.map(d => d.name).join(', ')}
`
      }
    }
    
    if (noteProfesseur) {
      imageContext += `\nNote du professeur (pour contextualiser) : ${noteProfesseur.substring(0, 300)}`
    }
    
    return imageContext
  }, [coursId, coursInfo, noteProfesseur])

  // ========== SEND MESSAGE ==========
  const sendMessage = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) return

    const isImageRequest = LLMService.shouldGenerateImage(query)

    let currentSessionId = sessionId
    if (!currentSessionId) {
      currentSessionId = await createSession()
      if (!currentSessionId) {
        setError('Impossible de créer la session')
        return
      }
    }
    
    // 🔍 DÉTERMINER LE MODÈLE À UTILISER
    // Priorité : préférence étudiant > préférence prof > défaut
    const effectiveModel = studentModelPreference 
      || coursInfo?.model_preference 
      || LLMService.getDefaultModel()
    
    console.log('🔍 Modèle effectif:', effectiveModel)
    console.log('   - Préférence étudiant:', studentModelPreference)
    console.log('   - Préférence prof:', coursInfo?.model_preference)
    console.log('   - Défaut:', LLMService.getDefaultModel())
    console.log('📸 Demande d\'image:', isImageRequest)
    
    const userMessage: Message = {
      role: 'user',
      content: query,
      created_at: new Date().toISOString()
    }
    setMessages(prev => [...prev, userMessage])
    
    await supabase.from('session_messages').insert({
      session_id: currentSessionId,
      role: 'user',
      content: query
    })

    if (isImageRequest) {
      setIsGeneratingImage(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      if (isImageRequest) {
        // GÉNÉRATION D'IMAGE
        console.log('🎨 Début génération image...')
        
        const imageContext = await buildImageContext(query)
        const basePrompt = LLMService.extractImagePrompt(query)
        const enrichedPrompt = LLMService.enrichPromptWithContext(basePrompt, imageContext)
        
        const imageResult = await LLMService.generateImage(
          enrichedPrompt,
          coursInfo?.titre
        )
        
        if (imageResult.success && imageResult.imageUrl) {
          console.log('✅ Image générée avec', imageResult.modelUsed)
          
          const assistantMessage: Message = {
            role: 'assistant',
            content: `✅ Voici une illustration générée à partir du contenu du cours "${coursInfo?.titre || ''}" : "${basePrompt}"`,
            created_at: new Date().toISOString(),
            imageUrl: imageResult.imageUrl,
            imagePrompt: basePrompt
          }
          
          setMessages(prev => [...prev, assistantMessage])
          
          await supabase.from('session_messages').insert({
            session_id: currentSessionId,
            role: 'assistant',
            content: assistantMessage.content,
            metadata: {
              imageUrl: imageResult.imageUrl,
              imagePrompt: basePrompt,
              enrichedPrompt: enrichedPrompt,
              modelUsed: imageResult.modelUsed,
              hasContext: !!imageContext
            }
          })
        } else {
          const errorMessage: Message = {
            role: 'assistant',
            content: `❌ Désolé, je n'ai pas pu générer l'image. ${imageResult.error || 'Service temporairement indisponible.'}\n\n💡 Essayez avec un prompt différent.`,
            created_at: new Date().toISOString()
          }
          setMessages(prev => [...prev, errorMessage])
          
          await supabase.from('session_messages').insert({
            session_id: currentSessionId,
            role: 'assistant',
            content: errorMessage.content,
            metadata: { error: imageResult.error }
          })
        }
        
      } else {
        // RÉPONSE TEXTUELLE
        const docsSummary = await RAGService.getDocumentsSummary(coursId!)
        console.log('📊 Documents disponibles:', docsSummary.count)
        
        let chunks: EnrichedDocumentChunk[] = await RAGService.searchRelevantChunks(coursId!, query, 15)
        
        if ((!chunks || chunks.length === 0) && docsSummary.count > 0) {
          console.log('⚠️ Aucun chunk pertinent, récupération échantillon')
          chunks = await RAGService.getAllChunks(coursId!, 10)
        }
        
        const hasRelevantChunks = chunks && chunks.length > 0
        
        let context = ''
        if (hasRelevantChunks) {
          context = RAGService.formatChunksForContext(chunks)
        } else {
          context = "Aucun document pertinent trouvé."
        }
        
        const metadata = {
          coursTitre: coursInfo?.titre || 'le cours',
          professeurNom: coursInfo?.professeur?.full_name || 'votre professeur',
          etudiantNom: userId,
          etudiantPrenom: userPrenom,
          documentsDisponibles: docsSummary.count,
          hasDocuments: docsSummary.count > 0,
          hasRelevantChunks: hasRelevantChunks,
          documentsList: docsSummary.list.map(doc => doc.name).join(', '),
          availableTopics: availableTopics,
          noteProfesseur: noteProfesseur,
          modelPreference: effectiveModel,  // ← UTILISER LE MODÈLE EFFECTIF
          documentsUtilises: chunks.map(chunk => ({
            source: chunk.doc_id,
            nom_fichier: chunk.file_name || chunk.document_info?.file_name || 'Document',
            extrait: chunk.content_chunk?.substring(0, 200) || ''
          }))
        }

        console.log('📤 Métadonnées envoyées au LLM:', {
          modelPreference: metadata.modelPreference,
          coursTitre: metadata.coursTitre,
          documentsDisponibles: metadata.documentsDisponibles,
          hasRelevantChunks: metadata.hasRelevantChunks
        })

        const assistantMessage = await LLMService.generateStreamingResponse(
          sessionType,
          query,
          context,
          messages.map(m => ({ role: m.role, content: m.content })),
          metadata,
          (partialContent: string) => {
            setMessages(prev => {
              const newMessages = [...prev]
              const lastMessage = newMessages[newMessages.length - 1]
              
              if (lastMessage?.role === 'assistant') {
                lastMessage.content = partialContent
              } else {
                newMessages.push({
                  role: 'assistant',
                  content: partialContent,
                  created_at: new Date().toISOString(),
                  hasDocuments: docsSummary.count > 0,
                  hasRelevantChunks: hasRelevantChunks,
                  documentsCount: docsSummary.count,
                  hasNoteProfesseur: !!noteProfesseur
                })
              }
              
              return newMessages
            })
          }
        )

        await supabase.from('session_messages').insert({
          session_id: currentSessionId,
          role: 'assistant',
          content: assistantMessage
        })
      }
      
      await supabase
        .from('learning_sessions')
        .update({ last_activity: new Date().toISOString() })
        .eq('id', currentSessionId)
      
    } catch (err) {
      console.error('❌ Erreur:', err)
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setLoading(false)
      setIsGeneratingImage(false)
    }
  }, [
    coursId, sessionId, sessionType, messages, createSession, 
    coursInfo, availableTopics, userPrenom, noteProfesseur, 
    buildImageContext, userId, studentModelPreference  // ← AJOUTER studentModelPreference
  ])

  const endSession = useCallback(async (): Promise<void> => {
    if (sessionId) {
      await supabase
        .from('learning_sessions')
        .update({ 
          ended_at: new Date().toISOString(),
          is_active: false 
        })
        .eq('id', sessionId)
      
      setSessionId(null)
      setMessages([])
    }
  }, [sessionId])

  return {
    messages,
    loading,
    isGeneratingImage,
    error,
    sendMessage,
    endSession,
    coursInfo,
    hasDocuments,
    documentsCount,
    availableTopics,
    noteProfesseur
  }
}