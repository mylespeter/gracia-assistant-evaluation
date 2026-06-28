

// // // services/llmService.ts - Version TypeScript complète
// // import type { Quiz, QuizQuestion, QuizState } from '@/types/quiz.types'

// // interface LLMMetadata {
// //   coursTitre: string
// //   professeurNom: string
// //   etudiantNom: string
// //   etudiantPrenom: string
// //   documentsDisponibles: number
// //   hasDocuments: boolean
// //   hasRelevantChunks: boolean
// //   documentsList: string
// //   availableTopics: string[]
// //   noteProfesseur: string | null
// //   modelPreference?: string
// //   documentsUtilises?: Array<{
// //     source: string
// //     nom_fichier: string
// //     extrait: string
// //   }>
// // }

// // interface LLMResponse {
// //   success: boolean
// //   message?: string
// //   error?: string
// //   usage?: {
// //     prompt_tokens: number
// //     completion_tokens: number
// //     total_tokens: number
// //   }
// //   hasDocuments?: boolean
// //   hasRelevantInfo?: boolean
// //   hasNoteProfesseur?: boolean
// //   modelUsed?: string
// // }

// // interface ImageGenerationResponse {
// //   success: boolean
// //   imageUrl?: string
// //   error?: string
// //   modelUsed?: string
// // }

// // interface Message {
// //   role: 'system' | 'user' | 'assistant'
// //   content: string
// // }

// // type SessionType = 'evaluation' | 'apprentissage' | 'conseil'
// // type StreamCallback = (partialContent: string) => void

// // export class LLMService {
// //   private static readonly API_KEY: string = process.env.OPENROUTER_API_KEY || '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'
// //   private static readonly API_URL: string = 'https://openrouter.ai/api/v1/chat/completions'
// //   private static readonly SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
// //   // Modèles
// //   private static readonly DEFAULT_MODEL: string = 'deepseek/deepseek-chat'
// //   private static readonly IMAGE_MODEL: string = 'google/gemini-2.5-flash-image' // Nano Banana

// //   /**
// //    * Détecte si la requête est une demande de génération d'image
// //    */
// //   static shouldGenerateImage(query: string): boolean {
// //     const imageKeywords = [
// //       'génère', 'crée', 'dessine', 'image', 'illustration',
// //       'schéma', 'diagramme', 'photo', 'visuel', 'affiche',
// //       'représente', 'montre-moi', 'visualise', 'graphique',
// //       'croquis', 'esquisse', 'peins', 'produis une image',
// //       'fais une image', 'crée une image', 'générer', 'créer',
// //       'illustrer', 'schématiser', 'représenter visuellement'
// //     ]
    
// //     const lowerQuery = query.toLowerCase()
// //     return imageKeywords.some(keyword => lowerQuery.includes(keyword))
// //   }

// //   /**
// //    * Extrait le prompt de base pour l'image
// //    */
// //   static extractImagePrompt(query: string): string {
// //     let cleanQuery = query
// //       .replace(/génère|crée|dessine|une image de|un schéma de|un diagramme de|fais une image de|crée une image de|montre-moi|peux-tu me montrer|générer|créer|dessiner|illustrer/gi, '')
// //       .trim()
    
// //     if (!cleanQuery || cleanQuery.length < 3) {
// //       cleanQuery = query
// //     }
    
// //     return cleanQuery
// //   }

// //   /**
// //    * Enrichit un prompt d'image avec le contexte du cours
// //    */
// //   static enrichPromptWithContext(basePrompt: string, context: string): string {
// //     if (!context || context.trim() === '') {
// //       return `une illustration éducative claire et professionnelle de : ${basePrompt}`
// //     }
    
// //     return `Crée une illustration éducative détaillée pour un cours.

// // SUJET DEMANDÉ : ${basePrompt}

// // ${context}

// // INSTRUCTIONS POUR L'ILLUSTRATION :
// // - L'illustration doit être éducative et professionnelle
// // - Intègre les concepts et mots-clés mentionnés dans le contexte ci-dessus
// // - Style clair et pédagogique, adapté à l'apprentissage
// // - Utilise des couleurs et une mise en page qui facilitent la compréhension
// // - Si pertinent, inclus des légendes ou annotations en français
// // - L'image doit être pertinente par rapport au contenu du cours`
// //   }

// //   /**
// //    * Génère une image via l'API OpenRouter
// //    */
// //   static async generateImage(prompt: string, context?: string): Promise<ImageGenerationResponse> {
// //     console.log('\n🔵 ========== GÉNÉRATION IMAGE OPENROUTER ==========')
// //     console.log('📝 Prompt:', prompt.substring(0, 200) + '...')
// //     console.log('🤖 Modèle:', this.IMAGE_MODEL)
    
// //     try {
// //       const response = await fetch(this.API_URL, {
// //         method: 'POST',
// //         headers: {
// //           'Authorization': `Bearer ${this.API_KEY}`,
// //           'Content-Type': 'application/json',
// //           'HTTP-Referer': this.SITE_URL,
// //           'X-Title': 'AI Tutor - Image Generation'
// //         },
// //         body: JSON.stringify({
// //           model: this.IMAGE_MODEL,
// //           messages: [{ 
// //             role: 'user', 
// //             content: prompt
// //           }],
// //           modalities: ['image', 'text'],
// //           stream: false
// //         })
// //       })

// //       console.log('📥 Status réponse:', response.status)

// //       if (!response.ok) {
// //         const errorText = await response.text()
// //         console.error('❌ Erreur API OpenRouter:', response.status, errorText)
// //         throw new Error(`API error: ${response.status}`)
// //       }

// //       const data = await response.json()
      
// //       const base64Image = this.extractImageFromOpenRouterResponse(data)
      
// //       if (base64Image) {
// //         console.log('✅ Image extraite avec succès (base64)')
// //         console.log('📏 Taille:', (base64Image.length / 1024).toFixed(2), 'KB')
        
// //         return { 
// //           success: true, 
// //           imageUrl: base64Image, 
// //           modelUsed: this.IMAGE_MODEL 
// //         }
// //       }
      
// //       console.error('❌ Aucune image trouvée dans la réponse')
// //       console.log('📄 Structure réponse:', JSON.stringify(data, null, 2).substring(0, 500))
      
// //       throw new Error('No image found in OpenRouter response')
      
// //     } catch (error) {
// //       console.error('❌ Erreur génération image:', error)
// //       return { 
// //         success: false, 
// //         error: error instanceof Error ? error.message : 'Erreur inconnue', 
// //         modelUsed: this.IMAGE_MODEL 
// //       }
// //     }
// //   }

// //   /**
// //    * Extrait l'image de la réponse OpenRouter
// //    */
// //   private static extractImageFromOpenRouterResponse(data: any): string | null {
// //     try {
// //       const message = data.choices?.[0]?.message
      
// //       // Format 1: images dans message.images (documentation OpenRouter)
// //       if (message?.images && Array.isArray(message.images) && message.images.length > 0) {
// //         const imageData = message.images[0]
// //         if (imageData.image_url?.url) {
// //           const imageUrl = imageData.image_url.url
// //           if (imageUrl.startsWith('data:image/')) {
// //             console.log('✅ Image trouvée dans message.images[0].image_url.url')
// //             return imageUrl
// //           }
// //         }
// //       }
      
// //       // Format 2: contenu multimodal
// //       if (message?.content) {
// //         const content = message.content
        
// //         if (Array.isArray(content)) {
// //           for (const part of content) {
// //             if (part.type === 'image_url' && part.image_url?.url) {
// //               console.log('✅ Image trouvée dans content multimodal')
// //               return part.image_url.url
// //             }
// //           }
// //         }
        
// //         if (typeof content === 'string') {
// //           const base64Match = content.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/)
// //           if (base64Match) {
// //             console.log('✅ Base64 trouvé dans contenu texte')
// //             return base64Match[0]
// //           }
// //         }
// //       }
      
// //       // Format 3: recherche récursive
// //       const jsonString = JSON.stringify(data)
// //       const base64Pattern = /data:image\/[^;]+;base64,[A-Za-z0-9+/=]{100,}/
// //       const match = jsonString.match(base64Pattern)
      
// //       if (match) {
// //         console.log('✅ Base64 trouvé par recherche récursive')
// //         return match[0]
// //       }
      
// //       return null
      
// //     } catch (error) {
// //       console.error('❌ Erreur extraction image:', error)
// //       return null
// //     }
// //   }

// //   /**
// //    * Génère une réponse textuelle
// //    */
// //   static async generateResponse(
// //     sessionType: SessionType,
// //     query: string,
// //     context: string,
// //     conversationHistory: Message[] = [],
// //     metadata: LLMMetadata
// //   ): Promise<LLMResponse> {
// //     const modelToUse = metadata.modelPreference || this.DEFAULT_MODEL
    
// //     const hasDocumentsInContext = Boolean(
// //       context && 
// //       context.length > 0 && 
// //       context !== "Aucun document disponible pour ce cours."
// //     )
    
// //     const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
// //     const documentsCount = metadata.documentsDisponibles || 0
// //     const documentsList = metadata.documentsList || ''
// //     const noteProfesseur = metadata.noteProfesseur || null
    
// //     let systemPrompt = this.getSystemPrompt(sessionType, metadata)
    
// //     if (noteProfesseur && noteProfesseur.trim()) {
// //       systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
// //     }
    
// //     if (hasDocumentsInContext && documentsCount > 0) {
// //       systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
// //     } else if (hasDocuments && !hasDocumentsInContext) {
// //       systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
// //     } else if (!hasDocuments) {
// //       systemPrompt += `\n\n⚠️ Aucun document n'est disponible pour ce cours.`
// //     }
    
// //     const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
// //     const messages: Message[] = [
// //       { role: 'system', content: systemPrompt + contextSection },
// //       ...conversationHistory.slice(-6),
// //       { role: 'user', content: query }
// //     ]

// //     try {
// //       const response = await fetch(this.API_URL, {
// //         method: 'POST',
// //         headers: {
// //           'Authorization': `Bearer ${this.API_KEY}`,
// //           'Content-Type': 'application/json',
// //           'HTTP-Referer': this.SITE_URL,
// //           'X-Title': 'AI Tutor - Chat'
// //         },
// //         body: JSON.stringify({
// //           model: modelToUse,
// //           messages,
// //           temperature: 0.7,
// //           max_tokens: 2000,
// //           top_p: 0.9,
// //           frequency_penalty: 0.3,
// //           presence_penalty: 0.3
// //         })
// //       })

// //       if (!response.ok) {
// //         const errorText = await response.text()
// //         console.error('Erreur API texte:', response.status, errorText)
// //         throw new Error(`Erreur API: ${response.status}`)
// //       }

// //       const data = await response.json()
      
// //       return {
// //         success: true,
// //         message: data.choices[0].message.content,
// //         usage: data.usage,
// //         hasDocuments,
// //         hasRelevantInfo: hasDocumentsInContext,
// //         hasNoteProfesseur: !!noteProfesseur,
// //         modelUsed: modelToUse
// //       }

// //     } catch (error) {
// //       console.error('❌ Erreur LLM texte:', error)
// //       return {
// //         success: false,
// //         error: error instanceof Error ? error.message : 'Erreur inconnue',
// //         modelUsed: modelToUse
// //       }
// //     }
// //   }

// //   /**
// //    * Génère une réponse en streaming
// //    */
// //   static async generateStreamingResponse(
// //     sessionType: SessionType,
// //     query: string,
// //     context: string,
// //     conversationHistory: Message[] = [],
// //     metadata: LLMMetadata,
// //     onChunk: StreamCallback
// //   ): Promise<string> {
// //     const modelToUse = metadata.modelPreference || this.DEFAULT_MODEL
    
// //     const hasDocumentsInContext = Boolean(
// //       context && 
// //       context.length > 0 && 
// //       context !== "Aucun document disponible pour ce cours."
// //     )
    
// //     const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
// //     const documentsCount = metadata.documentsDisponibles || 0
// //     const documentsList = metadata.documentsList || ''
// //     const noteProfesseur = metadata.noteProfesseur || null
    
// //     let systemPrompt = this.getSystemPrompt(sessionType, metadata)
    
// //     if (noteProfesseur && noteProfesseur.trim()) {
// //       systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
// //     }
    
// //     if (hasDocumentsInContext && documentsCount > 0) {
// //       systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
// //     } else if (hasDocuments && !hasDocumentsInContext) {
// //       systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
// //     }
    
// //     const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
// //     const messages: Message[] = [
// //       { role: 'system', content: systemPrompt + contextSection },
// //       ...conversationHistory.slice(-6),
// //       { role: 'user', content: query }
// //     ]

// //     let fullResponse = ''

// //     try {
// //       const response = await fetch(this.API_URL, {
// //         method: 'POST',
// //         headers: {
// //           'Authorization': `Bearer ${this.API_KEY}`,
// //           'Content-Type': 'application/json',
// //           'HTTP-Referer': this.SITE_URL,
// //           'X-Title': 'AI Tutor - Chat'
// //         },
// //         body: JSON.stringify({
// //           model: modelToUse,
// //           messages,
// //           temperature: 0.7,
// //           max_tokens: 2000,
// //           top_p: 0.9,
// //           frequency_penalty: 0.3,
// //           presence_penalty: 0.3,
// //           stream: true
// //         })
// //       })

// //       if (!response.ok) {
// //         const errorText = await response.text()
// //         console.error('Erreur API streaming:', response.status, errorText)
// //         throw new Error(`Erreur API: ${response.status}`)
// //       }

// //       const reader = response.body?.getReader()
// //       if (!reader) throw new Error('Response body not readable')

// //       const decoder = new TextDecoder()
// //       let buffer = ''

// //       while (true) {
// //         const { done, value } = await reader.read()
// //         if (done) break

// //         buffer += decoder.decode(value, { stream: true })

// //         while (true) {
// //           const lineEnd = buffer.indexOf('\n')
// //           if (lineEnd === -1) break

// //           const line = buffer.slice(0, lineEnd).trim()
// //           buffer = buffer.slice(lineEnd + 1)

// //           if (line.startsWith('data: ')) {
// //             const data = line.slice(6)
// //             if (data === '[DONE]') continue

// //             try {
// //               const parsed = JSON.parse(data)
// //               const content = parsed.choices[0]?.delta?.content
// //               if (content) {
// //                 fullResponse += content
// //                 onChunk(fullResponse)
// //               }
// //             } catch (e) {
// //               // Ignorer les erreurs de parsing
// //             }
// //           }
// //         }
// //       }

// //       return fullResponse

// //     } catch (error) {
// //       console.error('❌ Erreur streaming:', error)
// //       throw error
// //     }
// //   }

// //   /**
// //    * Retourne le prompt système selon le type de session
// //    */
// //   private static getSystemPrompt(sessionType: SessionType, metadata: LLMMetadata): string {
// //     const basePrompts: Record<SessionType, string> = {
// //       evaluation: `Tu es un professeur qui évalue les connaissances d'un étudiant sur le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// // Contexte:
// // - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// // - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// // Instructions:
// // 1. Pose des questions d'évaluation basées UNIQUEMENT sur les extraits de documents fournis
// // 2. Évalue les réponses de l'étudiant
// // 3. Donne des explications pédagogiques
// // 4. Si aucun document pertinent n'est disponible, indique-le clairement
// // 5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte" dans tes réponses`,

// //       apprentissage: `Tu es un tuteur pédagogique pour le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// // Contexte:
// // - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// // - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// // Instructions:
// // 1. Explique les concepts de manière claire et progressive
// // 2. Base-toi UNIQUEMENT sur les extraits de documents fournis
// // 3. Utilise des exemples concrets
// // 4. Si aucun document pertinent n'est disponible, indique-le clairement
// // 5. Propose des illustrations ou schémas si pertinent
// // 6. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"`,

// //       conseil: `Tu es un coach d'étude pour le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// // Contexte:
// // - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// // - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// // Instructions:
// // 1. Donne des conseils de méthodologie et d'organisation
// // 2. Base-toi sur le contenu des documents fournis
// // 3. Propose des techniques de mémorisation adaptées
// // 4. Suggère des façons de structurer les révisions
// // 5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"`
// //     }
    
// //     return basePrompts[sessionType] || basePrompts.apprentissage
// //   }



// //  static getDefaultModel(): string {
// //     return this.DEFAULT_MODEL
// //   }






// //   // Mise à jour de llmService.ts - Ajouter la méthode generateQuiz

// // // Dans la classe LLMService, ajouter :

// // static async generateQuiz(options: {
// //   context: string
// //   questionCount: number
// //   difficulty: 'easy' | 'medium' | 'hard' | 'mixed'
// //   coursTitre: string
// //   language?: string
// //   modelPreference?: string
// // }): Promise<{ questions: QuizQuestion[] }> {
// //   const { context, questionCount, difficulty, coursTitre, language = 'fr',   modelPreference  } = options
// //    const modelToUse = modelPreference || this.DEFAULT_MODEL
// //     console.log('🤖 Génération QCM avec modèle:', modelToUse)

// //   const difficultyPrompt = difficulty === 'mixed' 
// //     ? 'un mélange de questions faciles, moyennes et difficiles'
// //     : `des questions de niveau ${difficulty === 'easy' ? 'facile' : difficulty === 'medium' ? 'moyen' : 'difficile'}`

// //   const systemPrompt = `Tu es un expert en création de QCM éducatifs. Génère un questionnaire à choix multiples basé UNIQUEMENT sur le contenu fourni.

// // Format de réponse attendu (JSON strict) :
// // {
// //   "questions": [
// //     {
// //       "question": "Question posée",
// //       "options": ["Option A", "Option B", "Option C", "Option D"],
// //       "correctAnswer": 0,
// //       "explanation": "Explication détaillée de la réponse",
// //       "difficulty": "easy|medium|hard"
// //     }
// //   ]
// // }

// // Règles :
// // - Génère exactement ${questionCount} questions
// // - Chaque question doit avoir 4 options
// // - Les options doivent être plausibles mais une seule correcte
// // - ${difficultyPrompt}
// // - Base-toi strictement sur le contenu fourni
// // - Inclus une explication pédagogique pour chaque question
// // - Réponds UNIQUEMENT avec le JSON valide, sans texte supplémentaire`

// //   const messages = [
// //     { role: 'system', content: systemPrompt },
// //     { role: 'user', content: `Contexte du cours "${coursTitre}" :\n\n${context}\n\nGénère ${questionCount} questions de QCM en JSON.` }
// //   ]

// //   try {
// //     const response = await fetch(this.API_URL, {
// //       method: 'POST',
// //       headers: {
// //         'Authorization': `Bearer ${this.API_KEY}`,
// //         'Content-Type': 'application/json',
// //         'HTTP-Referer': this.SITE_URL,
// //       },
// //       body: JSON.stringify({
// //         // model: this.DEFAULT_MODEL,
// //         model: modelToUse, 
// //         messages,
// //         temperature: 0.7,
// //         max_tokens: 3000,
// //         response_format: { type: 'json_object' }
// //       })
// //     })

// //     if (!response.ok) {
// //       throw new Error(`API error: ${response.status}`)
// //     }

// //     const data = await response.json()
// //     const content = data.choices[0].message.content
    
// //     // Parser le JSON
// //     const parsed = JSON.parse(content)
    
// //     // Valider la structure
// //     if (!parsed.questions || !Array.isArray(parsed.questions)) {
// //       throw new Error('Format de réponse invalide')
// //     }

// //     return { questions: parsed.questions }

// //   } catch (error) {
// //     console.error('❌ Erreur génération QCM:', error)
// //     throw error
// //   }
// // }
// // }


// // services/llmService.ts - Version TypeScript complète
// import type { Quiz, QuizQuestion, QuizState } from '@/types/quiz.types'

// interface LLMMetadata {
//   coursTitre: string
//   professeurNom: string
//   etudiantNom: string
//   etudiantPrenom: string
//   documentsDisponibles: number
//   hasDocuments: boolean
//   hasRelevantChunks: boolean
//   documentsList: string
//   availableTopics: string[]
//   noteProfesseur: string | null
//   modelPreference?: string
//   documentsUtilises?: Array<{
//     source: string
//     nom_fichier: string
//     extrait: string
//   }>
// }

// interface LLMResponse {
//   success: boolean
//   message?: string
//   error?: string
//   usage?: {
//     prompt_tokens: number
//     completion_tokens: number
//     total_tokens: number
//   }
//   hasDocuments?: boolean
//   hasRelevantInfo?: boolean
//   hasNoteProfesseur?: boolean
//   modelUsed?: string
// }

// interface ImageGenerationResponse {
//   success: boolean
//   imageUrl?: string
//   error?: string
//   modelUsed?: string
// }

// interface Message {
//   role: 'system' | 'user' | 'assistant'
//   content: string
// }

// type SessionType = 'evaluation' | 'apprentissage' | 'conseil'
// type StreamCallback = (partialContent: string) => void

// export class LLMService {
//   private static readonly API_KEY: string = process.env.OPENROUTER_API_KEY || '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'
//   private static readonly API_URL: string = 'https://openrouter.ai/api/v1/chat/completions'
//   private static readonly SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
//   // Modèles
//   private static readonly DEFAULT_MODEL: string = 'deepseek/deepseek-chat'
//   private static readonly IMAGE_MODEL: string = 'google/gemini-2.5-flash-image'

//   // Mapping des anciens modèles vers les nouveaux (fallback)
//   private static readonly MODEL_FALLBACKS: Record<string, string> = {
//     'x-ai/grok-2': 'x-ai/grok-4.3',
//     'x-ai/grok-1': 'x-ai/grok-4.3',
//     'anthropic/claude-2': 'anthropic/claude-3-haiku',
//     'openai/gpt-4': 'openai/gpt-4o',
//     'google/gemini-pro': 'google/gemini-2.5-flash',
//     'meta-llama/llama-2-70b': 'meta-llama/llama-3.3-70b-instruct',
//     'qwen/qwen-2-72b': 'qwen/qwen-2.5-72b-instruct',
//   }

//   /**
//    * Résout le modèle à utiliser avec fallback automatique
//    */
//   private static resolveModel(preferredModel?: string): string {
//     if (!preferredModel) {
//       console.log('🔍 Aucun modèle préféré, utilisation du défaut:', this.DEFAULT_MODEL)
//       return this.DEFAULT_MODEL
//     }

//     // Vérifier si le modèle est obsolète
//     if (this.MODEL_FALLBACKS[preferredModel]) {
//       const fallback = this.MODEL_FALLBACKS[preferredModel]
//       console.warn(`⚠️ Modèle obsolète détecté: "${preferredModel}" → "${fallback}"`)
//       return fallback
//     }

//     console.log('🔍 Modèle résolu:', preferredModel)
//     return preferredModel
//   }

//   /**
//    * Retourne le modèle par défaut
//    */
//   static getDefaultModel(): string {
//     return this.DEFAULT_MODEL
//   }

//   /**
//    * Détecte si la requête est une demande de génération d'image
//    */
//   static shouldGenerateImage(query: string): boolean {
//     const imageKeywords = [
//       'génère', 'crée', 'dessine', 'image', 'illustration',
//       'schéma', 'diagramme', 'photo', 'visuel', 'affiche',
//       'représente', 'montre-moi', 'visualise', 'graphique',
//       'croquis', 'esquisse', 'peins', 'produis une image',
//       'fais une image', 'crée une image', 'générer', 'créer',
//       'illustrer', 'schématiser', 'représenter visuellement'
//     ]
    
//     const lowerQuery = query.toLowerCase()
//     return imageKeywords.some(keyword => lowerQuery.includes(keyword))
//   }

//   /**
//    * Extrait le prompt de base pour l'image
//    */
//   static extractImagePrompt(query: string): string {
//     let cleanQuery = query
//       .replace(/génère|crée|dessine|une image de|un schéma de|un diagramme de|fais une image de|crée une image de|montre-moi|peux-tu me montrer|générer|créer|dessiner|illustrer/gi, '')
//       .trim()
    
//     if (!cleanQuery || cleanQuery.length < 3) {
//       cleanQuery = query
//     }
    
//     return cleanQuery
//   }

//   /**
//    * Enrichit un prompt d'image avec le contexte du cours
//    */
//   static enrichPromptWithContext(basePrompt: string, context: string): string {
//     if (!context || context.trim() === '') {
//       return `une illustration éducative claire et professionnelle de : ${basePrompt}`
//     }
    
//     return `Crée une illustration éducative détaillée pour un cours.

// SUJET DEMANDÉ : ${basePrompt}

// ${context}

// INSTRUCTIONS POUR L'ILLUSTRATION :
// - L'illustration doit être éducative et professionnelle
// - Intègre les concepts et mots-clés mentionnés dans le contexte ci-dessus
// - Style clair et pédagogique, adapté à l'apprentissage
// - Utilise des couleurs et une mise en page qui facilitent la compréhension
// - Si pertinent, inclus des légendes ou annotations en français
// - L'image doit être pertinente par rapport au contenu du cours`
//   }

//   /**
//    * Génère une image via l'API OpenRouter
//    */
//   static async generateImage(prompt: string, context?: string): Promise<ImageGenerationResponse> {
//     console.log('\n🔵 ========== GÉNÉRATION IMAGE OPENROUTER ==========')
//     console.log('📝 Prompt:', prompt.substring(0, 200) + '...')
//     console.log('🤖 Modèle:', this.IMAGE_MODEL)
    
//     try {
//       const response = await fetch(this.API_URL, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${this.API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': this.SITE_URL,
//           'X-Title': 'AI Tutor - Image Generation'
//         },
//         body: JSON.stringify({
//           model: this.IMAGE_MODEL,
//           messages: [{ 
//             role: 'user', 
//             content: prompt
//           }],
//           modalities: ['image', 'text'],
//           stream: false
//         })
//       })

//       console.log('📥 Status réponse:', response.status)

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error('❌ Erreur API OpenRouter:', response.status, errorText)
//         throw new Error(`API error: ${response.status}`)
//       }

//       const data = await response.json()
      
//       const base64Image = this.extractImageFromOpenRouterResponse(data)
      
//       if (base64Image) {
//         console.log('✅ Image extraite avec succès (base64)')
//         console.log('📏 Taille:', (base64Image.length / 1024).toFixed(2), 'KB')
        
//         return { 
//           success: true, 
//           imageUrl: base64Image, 
//           modelUsed: this.IMAGE_MODEL 
//         }
//       }
      
//       console.error('❌ Aucune image trouvée dans la réponse')
//       console.log('📄 Structure réponse:', JSON.stringify(data, null, 2).substring(0, 500))
      
//       throw new Error('No image found in OpenRouter response')
      
//     } catch (error) {
//       console.error('❌ Erreur génération image:', error)
//       return { 
//         success: false, 
//         error: error instanceof Error ? error.message : 'Erreur inconnue', 
//         modelUsed: this.IMAGE_MODEL 
//       }
//     }
//   }

//   /**
//    * Extrait l'image de la réponse OpenRouter
//    */
//   private static extractImageFromOpenRouterResponse(data: any): string | null {
//     try {
//       const message = data.choices?.[0]?.message
      
//       // Format 1: images dans message.images
//       if (message?.images && Array.isArray(message.images) && message.images.length > 0) {
//         const imageData = message.images[0]
//         if (imageData.image_url?.url) {
//           const imageUrl = imageData.image_url.url
//           if (imageUrl.startsWith('data:image/')) {
//             console.log('✅ Image trouvée dans message.images[0].image_url.url')
//             return imageUrl
//           }
//         }
//       }
      
//       // Format 2: contenu multimodal
//       if (message?.content) {
//         const content = message.content
        
//         if (Array.isArray(content)) {
//           for (const part of content) {
//             if (part.type === 'image_url' && part.image_url?.url) {
//               console.log('✅ Image trouvée dans content multimodal')
//               return part.image_url.url
//             }
//           }
//         }
        
//         if (typeof content === 'string') {
//           const base64Match = content.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/)
//           if (base64Match) {
//             console.log('✅ Base64 trouvé dans contenu texte')
//             return base64Match[0]
//           }
//         }
//       }
      
//       // Format 3: recherche récursive
//       const jsonString = JSON.stringify(data)
//       const base64Pattern = /data:image\/[^;]+;base64,[A-Za-z0-9+/=]{100,}/
//       const match = jsonString.match(base64Pattern)
      
//       if (match) {
//         console.log('✅ Base64 trouvé par recherche récursive')
//         return match[0]
//       }
      
//       return null
      
//     } catch (error) {
//       console.error('❌ Erreur extraction image:', error)
//       return null
//     }
//   }

//   /**
//    * Génère une réponse textuelle
//    */
//   static async generateResponse(
//     sessionType: SessionType,
//     query: string,
//     context: string,
//     conversationHistory: Message[] = [],
//     metadata: LLMMetadata
//   ): Promise<LLMResponse> {
//     const modelToUse = this.resolveModel(metadata.modelPreference)
    
//     console.log('🤖 Modèle utilisé pour réponse:', modelToUse)
    
//     const hasDocumentsInContext = Boolean(
//       context && 
//       context.length > 0 && 
//       context !== "Aucun document disponible pour ce cours."
//     )
    
//     const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
//     const documentsCount = metadata.documentsDisponibles || 0
//     const documentsList = metadata.documentsList || ''
//     const noteProfesseur = metadata.noteProfesseur || null
    
//     let systemPrompt = this.getSystemPrompt(sessionType, metadata)
    
//     if (noteProfesseur && noteProfesseur.trim()) {
//       systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
//     }
    
//     if (hasDocumentsInContext && documentsCount > 0) {
//       systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
//     } else if (hasDocuments && !hasDocumentsInContext) {
//       systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
//     } else if (!hasDocuments) {
//       systemPrompt += `\n\n⚠️ Aucun document n'est disponible pour ce cours.`
//     }
    
//     const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
//     const messages: Message[] = [
//       { role: 'system', content: systemPrompt + contextSection },
//       ...conversationHistory.slice(-6),
//       { role: 'user', content: query }
//     ]

//     try {
//       const response = await fetch(this.API_URL, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${this.API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': this.SITE_URL,
//           'X-Title': 'AI Tutor - Chat'
//         },
//         body: JSON.stringify({
//           model: modelToUse,
//           messages,
//           temperature: 0.7,
//           max_tokens: 2000,
//           top_p: 0.9,
//           frequency_penalty: 0.3,
//           presence_penalty: 0.3
//         })
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error('Erreur API texte:', response.status, errorText)
//         throw new Error(`Erreur API: ${response.status}`)
//       }

//       const data = await response.json()
      
//       return {
//         success: true,
//         message: data.choices[0].message.content,
//         usage: data.usage,
//         hasDocuments,
//         hasRelevantInfo: hasDocumentsInContext,
//         hasNoteProfesseur: !!noteProfesseur,
//         modelUsed: modelToUse
//       }

//     } catch (error) {
//       console.error('❌ Erreur LLM texte:', error)
//       return {
//         success: false,
//         error: error instanceof Error ? error.message : 'Erreur inconnue',
//         modelUsed: modelToUse
//       }
//     }
//   }

//   /**
//    * Génère une réponse en streaming
//    */
//   static async generateStreamingResponse(
//     sessionType: SessionType,
//     query: string,
//     context: string,
//     conversationHistory: Message[] = [],
//     metadata: LLMMetadata,
//     onChunk: StreamCallback
//   ): Promise<string> {
//     const modelToUse = this.resolveModel(metadata.modelPreference)
    
//     console.log('🤖 Modèle utilisé pour streaming:', modelToUse)
//     console.log('📋 Métadonnées reçues:', {
//       modelPreference: metadata.modelPreference,
//       coursTitre: metadata.coursTitre,
//       hasDocuments: metadata.hasDocuments,
//       documentsDisponibles: metadata.documentsDisponibles
//     })
    
//     const hasDocumentsInContext = Boolean(
//       context && 
//       context.length > 0 && 
//       context !== "Aucun document disponible pour ce cours."
//     )
    
//     const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
//     const documentsCount = metadata.documentsDisponibles || 0
//     const documentsList = metadata.documentsList || ''
//     const noteProfesseur = metadata.noteProfesseur || null
    
//     let systemPrompt = this.getSystemPrompt(sessionType, metadata)
    
//     if (noteProfesseur && noteProfesseur.trim()) {
//       systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
//     }
    
//     if (hasDocumentsInContext && documentsCount > 0) {
//       systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
//     } else if (hasDocuments && !hasDocumentsInContext) {
//       systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
//     }
    
//     const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
//     const messages: Message[] = [
//       { role: 'system', content: systemPrompt + contextSection },
//       ...conversationHistory.slice(-6),
//       { role: 'user', content: query }
//     ]

//     let fullResponse = ''

//     try {
//       const response = await fetch(this.API_URL, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${this.API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': this.SITE_URL,
//           'X-Title': 'AI Tutor - Chat'
//         },
//         body: JSON.stringify({
//           model: modelToUse,
//           messages,
//           temperature: 0.7,
//           max_tokens: 2000,
//           top_p: 0.9,
//           frequency_penalty: 0.3,
//           presence_penalty: 0.3,
//           stream: true
//         })
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error('Erreur API streaming:', response.status, errorText)
//         throw new Error(`Erreur API: ${response.status}`)
//       }

//       const reader = response.body?.getReader()
//       if (!reader) throw new Error('Response body not readable')

//       const decoder = new TextDecoder()
//       let buffer = ''

//       while (true) {
//         const { done, value } = await reader.read()
//         if (done) break

//         buffer += decoder.decode(value, { stream: true })

//         while (true) {
//           const lineEnd = buffer.indexOf('\n')
//           if (lineEnd === -1) break

//           const line = buffer.slice(0, lineEnd).trim()
//           buffer = buffer.slice(lineEnd + 1)

//           if (line.startsWith('data: ')) {
//             const data = line.slice(6)
//             if (data === '[DONE]') continue

//             try {
//               const parsed = JSON.parse(data)
//               const content = parsed.choices[0]?.delta?.content
//               if (content) {
//                 fullResponse += content
//                 onChunk(fullResponse)
//               }
//             } catch (e) {
//               // Ignorer les erreurs de parsing
//             }
//           }
//         }
//       }

//       return fullResponse

//     } catch (error) {
//       console.error('❌ Erreur streaming:', error)
//       throw error
//     }
//   }

//   /**
//    * Retourne le prompt système selon le type de session
//    */
//   private static getSystemPrompt(sessionType: SessionType, metadata: LLMMetadata): string {
//     const basePrompts: Record<SessionType, string> = {
//       evaluation: `Tu es un professeur qui évalue les connaissances d'un étudiant sur le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// Contexte:
// - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// Instructions:
// 1. Pose des questions d'évaluation basées UNIQUEMENT sur les extraits de documents fournis
// 2. Évalue les réponses de l'étudiant
// 3. Donne des explications pédagogiques
// 4. Si aucun document pertinent n'est disponible, indique-le clairement
// 5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte" dans tes réponses`,

//       apprentissage: `Tu es un tuteur pédagogique pour le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// Contexte:
// - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// Instructions:
// 1. Explique les concepts de manière claire et progressive
// 2. Base-toi UNIQUEMENT sur les extraits de documents fournis
// 3. Utilise des exemples concrets
// 4. Si aucun document pertinent n'est disponible, indique-le clairement
// 5. Propose des illustrations ou schémas si pertinent
// 6. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"`,

//       conseil: `Tu es un coach d'étude pour le cours "${metadata.coursTitre || 'Non spécifié'}".
      
// Contexte:
// - Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
// - Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

// Instructions:
// 1. Donne des conseils de méthodologie et d'organisation
// 2. Base-toi sur le contenu des documents fournis
// 3. Propose des techniques de mémorisation adaptées
// 4. Suggère des façons de structurer les révisions
// 5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"`
//     }
    
//     return basePrompts[sessionType] || basePrompts.apprentissage
//   }

//   /**
//    * Génère un QCM
//    */
//   static async generateQuiz(options: {
//     context: string
//     questionCount: number
//     difficulty: 'easy' | 'medium' | 'hard' | 'mixed'
//     coursTitre: string
//     language?: string
//     modelPreference?: string
//   }): Promise<{ questions: QuizQuestion[] }> {
//     const { context, questionCount, difficulty, coursTitre, language = 'fr', modelPreference } = options
//     const modelToUse = this.resolveModel(modelPreference)
    
//     console.log('🤖 Génération QCM avec modèle:', modelToUse)

//     const difficultyPrompt = difficulty === 'mixed' 
//       ? 'un mélange de questions faciles, moyennes et difficiles'
//       : `des questions de niveau ${difficulty === 'easy' ? 'facile' : difficulty === 'medium' ? 'moyen' : 'difficile'}`

//     const systemPrompt = `Tu es un expert en création de QCM éducatifs. Génère un questionnaire à choix multiples basé UNIQUEMENT sur le contenu fourni.

// Format de réponse attendu (JSON strict) :
// {
//   "questions": [
//     {
//       "question": "Question posée",
//       "options": ["Option A", "Option B", "Option C", "Option D"],
//       "correctAnswer": 0,
//       "explanation": "Explication détaillée de la réponse",
//       "difficulty": "easy|medium|hard"
//     }
//   ]
// }

// Règles :
// - Génère exactement ${questionCount} questions
// - Chaque question doit avoir 4 options
// - Les options doivent être plausibles mais une seule correcte
// - ${difficultyPrompt}
// - Base-toi strictement sur le contenu fourni
// - Inclus une explication pédagogique pour chaque question
// - Réponds UNIQUEMENT avec le JSON valide, sans texte supplémentaire`

//     const messages = [
//       { role: 'system', content: systemPrompt },
//       { role: 'user', content: `Contexte du cours "${coursTitre}" :\n\n${context}\n\nGénère ${questionCount} questions de QCM en JSON.` }
//     ]

//     try {
//       const response = await fetch(this.API_URL, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${this.API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': this.SITE_URL,
//         },
//         body: JSON.stringify({
//           model: modelToUse,
//           messages,
//           temperature: 0.7,
//           max_tokens: 3000,
//           response_format: { type: 'json_object' }
//         })
//       })

//       if (!response.ok) {
//         throw new Error(`API error: ${response.status}`)
//       }

//       const data = await response.json()
//       const content = data.choices[0].message.content
      
//       const parsed = JSON.parse(content)
      
//       if (!parsed.questions || !Array.isArray(parsed.questions)) {
//         throw new Error('Format de réponse invalide')
//       }

//       return { questions: parsed.questions }

//     } catch (error) {
//       console.error('❌ Erreur génération QCM:', error)
//       throw error
//     }
//   }
// }

// services/llmService.ts - Version COMPLÈTE avec identité du modèle
import type { Quiz, QuizQuestion, QuizState } from '@/types/quiz.types'

interface LLMMetadata {
  coursTitre: string
  professeurNom: string
  etudiantNom: string
  etudiantPrenom: string
  documentsDisponibles: number
  hasDocuments: boolean
  hasRelevantChunks: boolean
  documentsList: string
  availableTopics: string[]
  noteProfesseur: string | null
  modelPreference?: string
  documentsUtilises?: Array<{
    source: string
    nom_fichier: string
    extrait: string
  }>
}

interface LLMResponse {
  success: boolean
  message?: string
  error?: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
  hasDocuments?: boolean
  hasRelevantInfo?: boolean
  hasNoteProfesseur?: boolean
  modelUsed?: string
}

interface ImageGenerationResponse {
  success: boolean
  imageUrl?: string
  error?: string
  modelUsed?: string
}

interface Message {
  role: 'system' | 'user' | 'assistant'
  content: string
}

type SessionType = 'evaluation' | 'apprentissage' | 'conseil'
type StreamCallback = (partialContent: string) => void

export class LLMService {
  private static readonly API_KEY: string = process.env.OPENROUTER_API_KEY || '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'
  private static readonly API_URL: string = 'https://openrouter.ai/api/v1/chat/completions'
  private static readonly SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
  // Modèles
  private static readonly DEFAULT_MODEL: string = 'deepseek/deepseek-chat'
  private static readonly IMAGE_MODEL: string = 'google/gemini-2.5-flash-image'

  // Mapping des noms d'affichage des modèles
  private static readonly MODEL_DISPLAY_NAMES: Record<string, string> = {
    'deepseek/deepseek-chat': 'DeepSeek',
    'anthropic/claude-3-haiku': 'Claude 3 Haiku',
    'openai/gpt-4o': 'GPT-4o',
    'google/gemini-2.5-flash': 'Gemini 2.5 Flash',
    'meta-llama/llama-3.3-70b-instruct': 'Llama 3.3 70B',
    'qwen/qwen-2.5-72b-instruct': 'Qwen 2.5 72B',
    'x-ai/grok-4.3': 'Grok 4.3',
    // 'zhipu/glm-4v-plus': 'GLM-4V Plus'
  }

  // Mapping des anciens modèles vers les nouveaux (fallback)
  private static readonly MODEL_FALLBACKS: Record<string, string> = {
    'x-ai/grok-2': 'x-ai/grok-4.3',
    'x-ai/grok-1': 'x-ai/grok-4.3',
    'anthropic/claude-2': 'anthropic/claude-3-haiku',
    'openai/gpt-4': 'openai/gpt-4o',
    'google/gemini-pro': 'google/gemini-2.5-flash',
    'meta-llama/llama-2-70b': 'meta-llama/llama-3.3-70b-instruct',
    'qwen/qwen-2-72b': 'qwen/qwen-2.5-72b-instruct',
  }

  /**
   * Résout le modèle à utiliser avec fallback automatique
   */
  private static resolveModel(preferredModel?: string): string {
    if (!preferredModel) {
      console.log('🔍 Aucun modèle préféré, utilisation du défaut:', this.DEFAULT_MODEL)
      return this.DEFAULT_MODEL
    }

    // Vérifier si le modèle est obsolète
    if (this.MODEL_FALLBACKS[preferredModel]) {
      const fallback = this.MODEL_FALLBACKS[preferredModel]
      console.warn(`⚠️ Modèle obsolète détecté: "${preferredModel}" → "${fallback}"`)
      return fallback
    }

    console.log('🔍 Modèle résolu:', preferredModel, '→', this.getModelDisplayName(preferredModel))
    return preferredModel
  }

  /**
   * Retourne le nom d'affichage d'un modèle
   */
  static getModelDisplayName(modelId?: string): string {
    if (!modelId) return 'un assistant IA'
    return LLMService.MODEL_DISPLAY_NAMES[modelId] || modelId.split('/').pop() || 'Assistant'
  }

  /**
   * Retourne le modèle par défaut
   */
  static getDefaultModel(): string {
    return this.DEFAULT_MODEL
  }

  /**
   * Détecte si la requête est une demande de génération d'image
   */
  static shouldGenerateImage(query: string): boolean {
    const imageKeywords = [
      'génère', 'crée', 'dessine', 'image', 'illustration',
      'schéma', 'diagramme', 'photo', 'visuel', 'affiche',
      'représente', 'montre-moi', 'visualise', 'graphique',
      'croquis', 'esquisse', 'peins', 'produis une image',
      'fais une image', 'crée une image', 'générer', 'créer',
      'illustrer', 'schématiser', 'représenter visuellement'
    ]
    
    const lowerQuery = query.toLowerCase()
    return imageKeywords.some(keyword => lowerQuery.includes(keyword))
  }

  /**
   * Extrait le prompt de base pour l'image
   */
  static extractImagePrompt(query: string): string {
    let cleanQuery = query
      .replace(/génère|crée|dessine|une image de|un schéma de|un diagramme de|fais une image de|crée une image de|montre-moi|peux-tu me montrer|générer|créer|dessiner|illustrer/gi, '')
      .trim()
    
    if (!cleanQuery || cleanQuery.length < 3) {
      cleanQuery = query
    }
    
    return cleanQuery
  }

  /**
   * Enrichit un prompt d'image avec le contexte du cours
   */
  static enrichPromptWithContext(basePrompt: string, context: string): string {
    if (!context || context.trim() === '') {
      return `une illustration éducative claire et professionnelle de : ${basePrompt}`
    }
    
    return `Crée une illustration éducative détaillée pour un cours.

SUJET DEMANDÉ : ${basePrompt}

${context}

INSTRUCTIONS POUR L'ILLUSTRATION :
- L'illustration doit être éducative et professionnelle
- Intègre les concepts et mots-clés mentionnés dans le contexte ci-dessus
- Style clair et pédagogique, adapté à l'apprentissage
- Utilise des couleurs et une mise en page qui facilitent la compréhension
- Si pertinent, inclus des légendes ou annotations en français
- L'image doit être pertinente par rapport au contenu du cours`
  }

  /**
   * Génère une image via l'API OpenRouter
   */
  static async generateImage(prompt: string, context?: string): Promise<ImageGenerationResponse> {
    console.log('\n🔵 ========== GÉNÉRATION IMAGE OPENROUTER ==========')
    console.log('📝 Prompt:', prompt.substring(0, 200) + '...')
    console.log('🤖 Modèle:', this.IMAGE_MODEL)
    
    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.SITE_URL,
          'X-Title': 'AI Tutor - Image Generation'
        },
        body: JSON.stringify({
          model: this.IMAGE_MODEL,
          messages: [{ 
            role: 'user', 
            content: prompt
          }],
          modalities: ['image', 'text'],
          stream: false
        })
      })

      console.log('📥 Status réponse:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Erreur API OpenRouter:', response.status, errorText)
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      
      const base64Image = this.extractImageFromOpenRouterResponse(data)
      
      if (base64Image) {
        console.log('✅ Image extraite avec succès (base64)')
        console.log('📏 Taille:', (base64Image.length / 1024).toFixed(2), 'KB')
        
        return { 
          success: true, 
          imageUrl: base64Image, 
          modelUsed: this.IMAGE_MODEL 
        }
      }
      
      console.error('❌ Aucune image trouvée dans la réponse')
      console.log('📄 Structure réponse:', JSON.stringify(data, null, 2).substring(0, 500))
      
      throw new Error('No image found in OpenRouter response')
      
    } catch (error) {
      console.error('❌ Erreur génération image:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue', 
        modelUsed: this.IMAGE_MODEL 
      }
    }
  }

  /**
   * Extrait l'image de la réponse OpenRouter
   */
  private static extractImageFromOpenRouterResponse(data: any): string | null {
    try {
      const message = data.choices?.[0]?.message
      
      // Format 1: images dans message.images
      if (message?.images && Array.isArray(message.images) && message.images.length > 0) {
        const imageData = message.images[0]
        if (imageData.image_url?.url) {
          const imageUrl = imageData.image_url.url
          if (imageUrl.startsWith('data:image/')) {
            console.log('✅ Image trouvée dans message.images[0].image_url.url')
            return imageUrl
          }
        }
      }
      
      // Format 2: contenu multimodal
      if (message?.content) {
        const content = message.content
        
        if (Array.isArray(content)) {
          for (const part of content) {
            if (part.type === 'image_url' && part.image_url?.url) {
              console.log('✅ Image trouvée dans content multimodal')
              return part.image_url.url
            }
          }
        }
        
        if (typeof content === 'string') {
          const base64Match = content.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/)
          if (base64Match) {
            console.log('✅ Base64 trouvé dans contenu texte')
            return base64Match[0]
          }
        }
      }
      
      // Format 3: recherche récursive
      const jsonString = JSON.stringify(data)
      const base64Pattern = /data:image\/[^;]+;base64,[A-Za-z0-9+/=]{100,}/
      const match = jsonString.match(base64Pattern)
      
      if (match) {
        console.log('✅ Base64 trouvé par recherche récursive')
        return match[0]
      }
      
      return null
      
    } catch (error) {
      console.error('❌ Erreur extraction image:', error)
      return null
    }
  }

  /**
   * Génère une réponse textuelle (non-streaming)
   */
  static async generateResponse(
    sessionType: SessionType,
    query: string,
    context: string,
    conversationHistory: Message[] = [],
    metadata: LLMMetadata
  ): Promise<LLMResponse> {
    const modelToUse = this.resolveModel(metadata.modelPreference)
    const modelDisplayName = this.getModelDisplayName(modelToUse)
    
    console.log('🤖 Modèle utilisé pour réponse:', modelToUse, '→', modelDisplayName)
    
    const hasDocumentsInContext = Boolean(
      context && 
      context.length > 0 && 
      context !== "Aucun document disponible pour ce cours."
    )
    
    const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
    const documentsCount = metadata.documentsDisponibles || 0
    const documentsList = metadata.documentsList || ''
    const noteProfesseur = metadata.noteProfesseur || null
    
    let systemPrompt = this.getSystemPrompt(sessionType, metadata, modelDisplayName)
    
    if (noteProfesseur && noteProfesseur.trim()) {
      systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
    }
    
    if (hasDocumentsInContext && documentsCount > 0) {
      systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
    } else if (hasDocuments && !hasDocumentsInContext) {
      systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
    } else if (!hasDocuments) {
      systemPrompt += `\n\n⚠️ Aucun document n'est disponible pour ce cours.`
    }
    
    const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
    const messages: Message[] = [
      { role: 'system', content: systemPrompt + contextSection },
      ...conversationHistory.slice(-6),
      { role: 'user', content: query }
    ]

    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.SITE_URL,
          'X-Title': 'AI Tutor - Chat'
        },
        body: JSON.stringify({
          model: modelToUse,
          messages,
          temperature: 0.7,
          max_tokens: 2000,
          top_p: 0.9,
          frequency_penalty: 0.3,
          presence_penalty: 0.3
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Erreur API texte:', response.status, errorText)
        throw new Error(`Erreur API: ${response.status}`)
      }

      const data = await response.json()
      
      return {
        success: true,
        message: data.choices[0].message.content,
        usage: data.usage,
        hasDocuments,
        hasRelevantInfo: hasDocumentsInContext,
        hasNoteProfesseur: !!noteProfesseur,
        modelUsed: modelToUse
      }

    } catch (error) {
      console.error('❌ Erreur LLM texte:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue',
        modelUsed: modelToUse
      }
    }
  }

  /**
   * Génère une réponse en streaming
   */
  static async generateStreamingResponse(
    sessionType: SessionType,
    query: string,
    context: string,
    conversationHistory: Message[] = [],
    metadata: LLMMetadata,
    onChunk: StreamCallback
  ): Promise<string> {
    const modelToUse = this.resolveModel(metadata.modelPreference)
    const modelDisplayName = this.getModelDisplayName(modelToUse)
    
    console.log('🤖 Modèle utilisé pour streaming:', modelToUse, '→', modelDisplayName)
    console.log('📋 Métadonnées reçues:', {
      modelPreference: metadata.modelPreference,
      modelResolu: modelToUse,
      modelDisplayName: modelDisplayName,
      coursTitre: metadata.coursTitre,
      hasDocuments: metadata.hasDocuments,
      documentsDisponibles: metadata.documentsDisponibles
    })
    
    const hasDocumentsInContext = Boolean(
      context && 
      context.length > 0 && 
      context !== "Aucun document disponible pour ce cours."
    )
    
    const hasDocuments = metadata.hasDocuments || metadata.documentsDisponibles > 0
    const documentsCount = metadata.documentsDisponibles || 0
    const documentsList = metadata.documentsList || ''
    const noteProfesseur = metadata.noteProfesseur || null
    
    let systemPrompt = this.getSystemPrompt(sessionType, metadata, modelDisplayName)
    
    if (noteProfesseur && noteProfesseur.trim()) {
      systemPrompt += `\n\n## NOTE DU PROFESSEUR ##\n${noteProfesseur}\n\nUtilise cette note pour contextualiser tes réponses.`
    }
    
    if (hasDocumentsInContext && documentsCount > 0) {
      systemPrompt += `\n\n✅ ${documentsCount} document(s) disponible(s) : ${documentsList}`
    } else if (hasDocuments && !hasDocumentsInContext) {
      systemPrompt += `\n\n⚠️ ${documentsCount} document(s) existe(nt) mais aucun extrait pertinent n'a été trouvé.`
    } else if (!hasDocuments) {
      systemPrompt += `\n\n⚠️ Aucun document n'est disponible pour ce cours.`
    }
    
    const contextSection = `\n\n📚 EXTRAITS DES DOCUMENTS DU COURS :\n${context || 'Aucun document disponible.'}`
    
    const messages: Message[] = [
      { role: 'system', content: systemPrompt + contextSection },
      ...conversationHistory.slice(-6),
      { role: 'user', content: query }
    ]

    let fullResponse = ''

    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.SITE_URL,
          'X-Title': 'AI Tutor - Chat'
        },
        body: JSON.stringify({
          model: modelToUse,
          messages,
          temperature: 0.7,
          max_tokens: 2000,
          top_p: 0.9,
          frequency_penalty: 0.3,
          presence_penalty: 0.3,
          stream: true
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Erreur API streaming:', response.status, errorText)
        throw new Error(`Erreur API: ${response.status}`)
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error('Response body not readable')

      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        while (true) {
          const lineEnd = buffer.indexOf('\n')
          if (lineEnd === -1) break

          const line = buffer.slice(0, lineEnd).trim()
          buffer = buffer.slice(lineEnd + 1)

          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            if (data === '[DONE]') continue

            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices[0]?.delta?.content
              if (content) {
                fullResponse += content
                onChunk(fullResponse)
              }
            } catch (e) {
              // Ignorer les erreurs de parsing
            }
          }
        }
      }

      return fullResponse

    } catch (error) {
      console.error('❌ Erreur streaming:', error)
      throw error
    }
  }

  /**
   * Retourne le prompt système selon le type de session
   * Avec l'identité du modèle clairement définie
   */
  private static getSystemPrompt(sessionType: SessionType, metadata: LLMMetadata, modelDisplayName: string): string {
    const basePrompts: Record<SessionType, string> = {
      evaluation: `Tu es un professeur qui évalue les connaissances d'un étudiant sur le cours "${metadata.coursTitre || 'Non spécifié'}".

⚠️ IDENTITÉ : Tu es propulsé par le modèle d'IA "${modelDisplayName}". Si on te demande quel modèle tu es, tu DOIS répondre que tu es ${modelDisplayName}. Ne dis JAMAIS que tu es un autre modèle.

Contexte:
- Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
- Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

Instructions:
1. Pose des questions d'évaluation basées UNIQUEMENT sur les extraits de documents fournis
2. Évalue les réponses de l'étudiant
3. Donne des explications pédagogiques
4. Si aucun document pertinent n'est disponible, indique-le clairement
5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte" dans tes réponses
6. Si l'étudiant te demande quel modèle ou quelle IA tu es, réponds : "Je suis ${modelDisplayName}, le modèle d'IA sélectionné pour t'assister dans ce cours."`,

      apprentissage: `Tu es un tuteur pédagogique pour le cours "${metadata.coursTitre || 'Non spécifié'}".

⚠️ IDENTITÉ : Tu es propulsé par le modèle d'IA "${modelDisplayName}". Si on te demande quel modèle tu es, tu DOIS répondre que tu es ${modelDisplayName}. Ne dis JAMAIS que tu es un autre modèle.

Contexte:
- Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
- Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

Instructions:
1. Explique les concepts de manière claire et progressive
2. Base-toi UNIQUEMENT sur les extraits de documents fournis
3. Utilise des exemples concrets
4. Si aucun document pertinent n'est disponible, indique-le clairement
5. Propose des illustrations ou schémas si pertinent
6. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"
7. Si l'étudiant te demande quel modèle ou quelle IA tu es, réponds : "Je suis ${modelDisplayName}, le modèle d'IA sélectionné pour t'assister dans ce cours."`,

      conseil: `Tu es un coach d'étude pour le cours "${metadata.coursTitre || 'Non spécifié'}".

⚠️ IDENTITÉ : Tu es propulsé par le modèle d'IA "${modelDisplayName}". Si on te demande quel modèle tu es, tu DOIS répondre que tu es ${modelDisplayName}. Ne dis JAMAIS que tu es un autre modèle.

Contexte:
- Professeur du cours: ${metadata.professeurNom || 'Non spécifié'}
- Étudiant: ${metadata.etudiantPrenom || 'cher étudiant'}

Instructions:
1. Donne des conseils de méthodologie et d'organisation
2. Base-toi sur le contenu des documents fournis
3. Propose des techniques de mémorisation adaptées
4. Suggère des façons de structurer les révisions
5. Ne mentionne JAMAIS "le document fourni" ou "selon le texte"
6. Si l'étudiant te demande quel modèle ou quelle IA tu es, réponds : "Je suis ${modelDisplayName}, le modèle d'IA sélectionné pour t'assister dans ce cours."`
    }
    
    return basePrompts[sessionType] || basePrompts.apprentissage
  }

  /**
   * Génère un QCM basé sur le contenu du cours
   */
  static async generateQuiz(options: {
    context: string
    questionCount: number
    difficulty: 'easy' | 'medium' | 'hard' | 'mixed'
    coursTitre: string
    language?: string
    modelPreference?: string
  }): Promise<{ questions: QuizQuestion[] }> {
    const { context, questionCount, difficulty, coursTitre, language = 'fr', modelPreference } = options
    const modelToUse = this.resolveModel(modelPreference)
    const modelDisplayName = this.getModelDisplayName(modelToUse)
    
    console.log('🤖 Génération QCM avec modèle:', modelToUse, '→', modelDisplayName)

    const difficultyPrompt = difficulty === 'mixed' 
      ? 'un mélange de questions faciles, moyennes et difficiles'
      : `des questions de niveau ${difficulty === 'easy' ? 'facile' : difficulty === 'medium' ? 'moyen' : 'difficile'}`

    const systemPrompt = `Tu es un expert en création de QCM éducatifs. Tu es propulsé par ${modelDisplayName}. Génère un questionnaire à choix multiples basé UNIQUEMENT sur le contenu fourni.

Format de réponse attendu (JSON strict) :
{
  "questions": [
    {
      "question": "Question posée",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explication détaillée de la réponse",
      "difficulty": "easy|medium|hard"
    }
  ]
}

Règles :
- Génère exactement ${questionCount} questions
- Chaque question doit avoir 4 options
- Les options doivent être plausibles mais une seule correcte
- ${difficultyPrompt}
- Base-toi strictement sur le contenu fourni
- Inclus une explication pédagogique pour chaque question
- Réponds UNIQUEMENT avec le JSON valide, sans texte supplémentaire`

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Contexte du cours "${coursTitre}" :\n\n${context}\n\nGénère ${questionCount} questions de QCM en JSON.` }
    ]

    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.SITE_URL,
        },
        body: JSON.stringify({
          model: modelToUse,
          messages,
          temperature: 0.7,
          max_tokens: 3000,
          response_format: { type: 'json_object' }
        })
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      const content = data.choices[0].message.content
      
      const parsed = JSON.parse(content)
      
      if (!parsed.questions || !Array.isArray(parsed.questions)) {
        throw new Error('Format de réponse invalide')
      }

      return { questions: parsed.questions }

    } catch (error) {
      console.error('❌ Erreur génération QCM:', error)
      throw error
    }
  }
}