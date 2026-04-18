

// // // services/ragService.js
// // import { supabase } from '@/lib/supabase'

// // export class RAGService {
// //   // Créer embedding pour une requête
// //   static async createQueryEmbedding(query) {
// //     try {
// //       const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
// //         method: 'POST',
// //         headers: {
// //           'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY || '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'}`,
// //           'Content-Type': 'application/json',
// //           'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
// //           'X-Title': 'AI Tutor'
// //         },
// //         body: JSON.stringify({
// //           model: 'openai/text-embedding-3-large',
// //           input: query
// //         })
// //       });

// //       if (!response.ok) {
// //         throw new Error('Erreur création embedding');
// //       }

// //       const data = await response.json();
// //       return data.data[0].embedding;
// //     } catch (error) {
// //       console.error('❌ Erreur création embedding:', error);
// //       return null;
// //     }
// //   }

// //   // Rechercher les chunks pertinents pour un cours
// //   static async searchRelevantChunks(coursId, query, limit = 10) {
// //     try {
// //       console.log('🔍 Recherche de chunks pour cours:', coursId, 'query:', query);
      
// //       // Créer l'embedding de la requête
// //       const queryEmbedding = await this.createQueryEmbedding(query);
      
// //       if (!queryEmbedding) {
// //         console.log('⚠️ Fallback à la recherche textuelle');
// //         return await this.searchTextualChunks(coursId, query, limit);
// //       }

// //       // Recherche par similarité vectorielle
// //       const { data: chunks, error } = await supabase.rpc('match_document_chunks', {
// //         query_embedding: queryEmbedding,
// //         match_threshold: 0.3, // Réduire le seuil pour avoir plus de résultats
// //         match_count: limit,
// //         cours_filter: coursId
// //       });

// //       if (error) {
// //         console.error('❌ Erreur recherche vectorielle:', error);
// //         return await this.searchTextualChunks(coursId, query, limit);
// //       }

// //       console.log(`📄 ${chunks?.length || 0} chunks trouvés par recherche vectorielle`);

// //       // Enrichir les chunks avec les informations des documents
// //       if (chunks && chunks.length > 0) {
// //         const docIds = [...new Set(chunks.map(c => c.doc_id).filter(Boolean))];
        
// //         if (docIds.length > 0) {
// //           const { data: documents } = await supabase
// //             .from('documents')
// //             .select('id, file_name, file_type')
// //             .in('id', docIds);
          
// //           const docMap = {};
// //           documents?.forEach(doc => {
// //             docMap[doc.id] = doc;
// //           });
          
// //           const enrichedChunks = chunks.map(chunk => ({
// //             ...chunk,
// //             document_info: docMap[chunk.doc_id] || null,
// //             file_name: docMap[chunk.doc_id]?.file_name || 'Document sans nom'
// //           }));
          
// //           console.log('📚 Chunks enrichis avec infos documents:', enrichedChunks.map(c => ({
// //             doc_id: c.doc_id,
// //             file_name: c.file_name,
// //             similarity: c.similarity
// //           })));
          
// //           return enrichedChunks;
// //         }
// //       }

// //       return chunks || [];
// //     } catch (error) {
// //       console.error('❌ Erreur recherche chunks:', error);
// //       return [];
// //     }
// //   }

// //   // Recherche textuelle (fallback)
// //   static async searchTextualChunks(coursId, query, limit = 10) {
// //     console.log('📝 Recherche textuelle pour:', query);
    
// //     const { data, error } = await supabase
// //       .from('document_chunks')
// //       .select('*')
// //       .eq('cours_id', coursId)
// //       .textSearch('content_chunk', query, {
// //         config: 'french',
// //         type: 'websearch'
// //       })
// //       .limit(limit);

// //     if (error) {
// //       console.error('Erreur recherche textuelle:', error);
// //       return [];
// //     }

// //     console.log(`📄 ${data?.length || 0} chunks trouvés par recherche textuelle`);

// //     // Enrichir avec les infos des documents
// //     if (data && data.length > 0) {
// //       const docIds = [...new Set(data.map(c => c.doc_id).filter(Boolean))];
      
// //       if (docIds.length > 0) {
// //         const { data: documents } = await supabase
// //           .from('documents')
// //           .select('id, file_name, file_type')
// //           .in('id', docIds);
        
// //         const docMap = {};
// //         documents?.forEach(doc => {
// //           docMap[doc.id] = doc;
// //         });
        
// //         return data.map(chunk => ({
// //           ...chunk,
// //           document_info: docMap[chunk.doc_id] || null,
// //           file_name: docMap[chunk.doc_id]?.file_name || 'Document sans nom'
// //         }));
// //       }
// //     }

// //     return data || [];
// //   }

// //   // Récupérer TOUS les chunks d'un cours (pour avoir une vue d'ensemble)
// //   static async getAllChunks(coursId, limit = 20) {
// //     const { data, error } = await supabase
// //       .from('document_chunks')
// //       .select(`
// //         *,
// //         documents!inner (
// //           id,
// //           file_name,
// //           file_type
// //         )
// //       `)
// //       .eq('cours_id', coursId)
// //       .limit(limit);

// //     if (error) {
// //       console.error('Erreur récupération tous les chunks:', error);
// //       return [];
// //     }

// //     return data.map(chunk => ({
// //       ...chunk,
// //       file_name: chunk.documents?.file_name || 'Document sans nom'
// //     }));
// //   }

// //   // Formater les chunks pour le contexte avec références claires
// //   static formatChunksForContext(chunks) {
// //     if (!chunks || chunks.length === 0) {
// //       return "Aucun document disponible pour ce cours.";
// //     }

// //     console.log('🎨 Formatage de', chunks.length, 'chunks pour le contexte');
    
// //     // Grouper par document pour un meilleur contexte
// //     const chunksByDoc = new Map();
    
// //     chunks.forEach((chunk, index) => {
// //       const docName = chunk.file_name || chunk.document_info?.file_name || `Document ${chunk.doc_id || index + 1}`;
// //       if (!chunksByDoc.has(docName)) {
// //         chunksByDoc.set(docName, []);
// //       }
// //       chunksByDoc.get(docName).push({
// //         content: chunk.content_chunk,
// //         index: chunk.chunk_index,
// //         similarity: chunk.similarity
// //       });
// //     });

// //     // Formater le contexte document par document
// //     let formattedContext = `📚 CONTENU DES DOCUMENTS DISPONIBLES (${chunksByDoc.size} document(s)):\n\n`;
    
// //     let docCounter = 1;
// //     for (const [docName, docChunks] of chunksByDoc.entries()) {
// //       formattedContext += `========================================\n`;
// //       formattedContext += `📄 DOCUMENT ${docCounter} : ${docName}\n`;
// //       formattedContext += `========================================\n\n`;
      
// //       // Trier les chunks par index
// //       docChunks.sort((a, b) => (a.index || 0) - (b.index || 0));
      
// //       docChunks.forEach((chunk, idx) => {
// //         formattedContext += `[Extrait ${idx + 1}]:\n${chunk.content}\n\n`;
// //       });
      
// //       formattedContext += `---\n\n`;
// //       docCounter++;
// //     }
    
// //     console.log('📝 Contexte formaté (premieres lignes):', formattedContext.substring(0, 500));
    
// //     return formattedContext;
// //   }

// //   // Formater les chunks pour le contexte avec références spécifiques
// //   static formatChunksForContextWithReferences(chunks) {
// //     if (!chunks || chunks.length === 0) {
// //       return "Aucun document disponible pour ce cours.";
// //     }

// //     return chunks.map((chunk, index) => {
// //       const docName = chunk.file_name || chunk.document_info?.file_name || 'Document';
// //       return `[Document ${index + 1} - ${docName}]:\n${chunk.content_chunk}`;
// //     }).join('\n\n---\n\n');
// //   }

// //   // Obtenir un résumé des documents disponibles
// //   static async getDocumentsSummary(coursId) {
// //     const { data: documents, error } = await supabase
// //       .from('documents')
// //       .select('id, file_name, file_type, size')
// //       .eq('cours_id', coursId);

// //     if (error || !documents) {
// //       return { count: 0, list: [] };
// //     }

// //     return {
// //       count: documents.length,
// //       list: documents.map(doc => ({
// //         id: doc.id,
// //         name: doc.file_name,
// //         type: doc.file_type,
// //         size: doc.size
// //       }))
// //     };
// //   }
// // }


// // services/ragService.ts - Version TypeScript complète

// import { supabase } from '@/lib/supabase'

// // Types
// export interface DocumentChunk {
//   id: string
//   content_chunk: string
//   doc_id: string
//   cours_id: string
//   chunk_index?: number
//   similarity?: number
//   file_name?: string
//   document_info?: DocumentInfo | null
// }

// export interface DocumentInfo {
//   id: string
//   file_name: string
//   file_type: string
//   size?: number
// }

// export interface DocumentSummary {
//   count: number
//   list: Array<{
//     id: string
//     name: string
//     type: string
//     size?: number
//   }>
// }

// export interface EnrichedDocumentChunk extends DocumentChunk {
//   document_info: DocumentInfo | null
//   file_name: string
// }

// export class RAGService {
//   private static readonly OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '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'
//   private static readonly SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
//   private static readonly EMBEDDING_MODEL = 'openai/text-embedding-3-large'

//   /**
//    * Crée un embedding vectoriel pour une requête via OpenRouter
//    */
//   static async createQueryEmbedding(query: string): Promise<number[] | null> {
//     try {
//       console.log('🔢 Création embedding pour:', query.substring(0, 100))
      
//       const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${this.OPENROUTER_API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': this.SITE_URL,
//           'X-Title': 'AI Tutor - Embeddings'
//         },
//         body: JSON.stringify({
//           model: this.EMBEDDING_MODEL,
//           input: query
//         })
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error('Erreur API embedding:', response.status, errorText)
//         throw new Error(`Erreur création embedding: ${response.status}`)
//       }

//       const data = await response.json()
//       return data.data[0].embedding
//     } catch (error) {
//       console.error('❌ Erreur création embedding:', error)
//       return null
//     }
//   }

//   /**
//    * Recherche les chunks pertinents pour un cours par similarité vectorielle
//    */
//   static async searchRelevantChunks(
//     coursId: string, 
//     query: string, 
//     limit: number = 10
//   ): Promise<EnrichedDocumentChunk[]> {
//     try {
//       console.log('🔍 Recherche vectorielle pour cours:', coursId)
      
//       // Créer l'embedding de la requête
//       const queryEmbedding = await this.createQueryEmbedding(query)
      
//       if (!queryEmbedding) {
//         console.log('⚠️ Fallback à la recherche textuelle')
//         return await this.searchTextualChunks(coursId, query, limit)
//       }

//       // Recherche par similarité vectorielle via RPC Supabase
//       const { data: chunks, error } = await supabase.rpc('match_document_chunks', {
//         query_embedding: queryEmbedding,
//         match_threshold: 0.3,
//         match_count: limit,
//         cours_filter: coursId
//       })

//       if (error) {
//         console.error('❌ Erreur recherche vectorielle:', error)
//         return await this.searchTextualChunks(coursId, query, limit)
//       }

//       console.log(`📄 ${chunks?.length || 0} chunks trouvés par recherche vectorielle`)

//       // Enrichir les chunks avec les informations des documents
//       if (chunks && chunks.length > 0) {
//         return await this.enrichChunksWithDocumentInfo(chunks)
//       }

//       return []
//     } catch (error) {
//       console.error('❌ Erreur recherche chunks:', error)
//       return []
//     }
//   }

//   /**
//    * Recherche textuelle (fallback quand l'embedding échoue)
//    */
//   static async searchTextualChunks(
//     coursId: string, 
//     query: string, 
//     limit: number = 10
//   ): Promise<EnrichedDocumentChunk[]> {
//     console.log('📝 Recherche textuelle pour:', query.substring(0, 100))
    
//     const { data, error } = await supabase
//       .from('document_chunks')
//       .select('*')
//       .eq('cours_id', coursId)
//       .textSearch('content_chunk', query, {
//         config: 'french',
//         type: 'websearch'
//       })
//       .limit(limit)

//     if (error) {
//       console.error('Erreur recherche textuelle:', error)
//       return []
//     }

//     console.log(`📄 ${data?.length || 0} chunks trouvés par recherche textuelle`)

//     if (data && data.length > 0) {
//       return await this.enrichChunksWithDocumentInfo(data)
//     }

//     return []
//   }

//   /**
//    * Enrichit les chunks avec les informations des documents associés
//    */
//   private static async enrichChunksWithDocumentInfo(
//     chunks: DocumentChunk[]
//   ): Promise<EnrichedDocumentChunk[]> {
//     const docIds = [...new Set(chunks.map(c => c.doc_id).filter(Boolean))]
    
//     if (docIds.length === 0) {
//       return chunks.map(chunk => ({
//         ...chunk,
//         document_info: null,
//         file_name: 'Document sans nom'
//       }))
//     }

//     const { data: documents } = await supabase
//       .from('documents')
//       .select('id, file_name, file_type')
//       .in('id', docIds)
    
//     const docMap: Record<string, DocumentInfo> = {}
//     documents?.forEach(doc => {
//       docMap[doc.id] = doc as DocumentInfo
//     })
    
//     const enrichedChunks = chunks.map(chunk => ({
//       ...chunk,
//       document_info: docMap[chunk.doc_id] || null,
//       file_name: docMap[chunk.doc_id]?.file_name || 'Document sans nom'
//     }))
    
//     console.log('📚 Chunks enrichis:', enrichedChunks.map(c => ({
//       doc_id: c.doc_id,
//       file_name: c.file_name,
//       similarity: c.similarity
//     })))
    
//     return enrichedChunks
//   }

//   /**
//    * Récupère tous les chunks d'un cours (échantillon)
//    */
//   static async getAllChunks(coursId: string, limit: number = 20): Promise<EnrichedDocumentChunk[]> {
//     const { data, error } = await supabase
//       .from('document_chunks')
//       .select(`
//         *,
//         documents:doc_id (
//           id,
//           file_name,
//           file_type
//         )
//       `)
//       .eq('cours_id', coursId)
//       .limit(limit)

//     if (error) {
//       console.error('Erreur récupération tous les chunks:', error)
//       return []
//     }

//     return (data || []).map((chunk: any) => ({
//       ...chunk,
//       file_name: chunk.documents?.file_name || 'Document sans nom',
//       document_info: chunk.documents || null
//     }))
//   }

//   /**
//    * Formate les chunks pour le contexte LLM (regroupé par document)
//    */
//   static formatChunksForContext(chunks: EnrichedDocumentChunk[]): string {
//     if (!chunks || chunks.length === 0) {
//       return "Aucun document disponible pour ce cours."
//     }

//     console.log('🎨 Formatage de', chunks.length, 'chunks pour le contexte')
    
//     // Grouper par document
//     const chunksByDoc = new Map<string, Array<{ content: string; index?: number; similarity?: number }>>()
    
//     chunks.forEach((chunk) => {
//       const docName = chunk.file_name || chunk.document_info?.file_name || `Document ${chunk.doc_id}`
//       if (!chunksByDoc.has(docName)) {
//         chunksByDoc.set(docName, [])
//       }
//       chunksByDoc.get(docName)!.push({
//         content: chunk.content_chunk,
//         index: chunk.chunk_index,
//         similarity: chunk.similarity
//       })
//     })

//     // Formater le contexte
//     let formattedContext = `📚 CONTENU DES DOCUMENTS DISPONIBLES (${chunksByDoc.size} document(s)):\n\n`
    
//     let docCounter = 1
//     for (const [docName, docChunks] of chunksByDoc.entries()) {
//       formattedContext += `${'='.repeat(40)}\n`
//       formattedContext += `📄 DOCUMENT ${docCounter} : ${docName}\n`
//       formattedContext += `${'='.repeat(40)}\n\n`
      
//       // Trier par index
//       docChunks.sort((a, b) => (a.index || 0) - (b.index || 0))
      
//       docChunks.forEach((chunk, idx) => {
//         formattedContext += `[Extrait ${idx + 1}]`
//         if (chunk.similarity) {
//           formattedContext += ` (pertinence: ${(chunk.similarity * 100).toFixed(1)}%)`
//         }
//         formattedContext += `:\n${chunk.content}\n\n`
//       })
      
//       formattedContext += `---\n\n`
//       docCounter++
//     }
    
//     return formattedContext
//   }

//   /**
//    * Formate les chunks avec références numériques
//    */
//   static formatChunksForContextWithReferences(chunks: EnrichedDocumentChunk[]): string {
//     if (!chunks || chunks.length === 0) {
//       return "Aucun document disponible pour ce cours."
//     }

//     return chunks.map((chunk, index) => {
//       const docName = chunk.file_name || chunk.document_info?.file_name || 'Document'
//       return `[Document ${index + 1} - ${docName}]:\n${chunk.content_chunk}`
//     }).join('\n\n---\n\n')
//   }

//   /**
//    * Obtient un résumé des documents disponibles pour un cours
//    */
//   static async getDocumentsSummary(coursId: string): Promise<DocumentSummary> {
//     const { data: documents, error } = await supabase
//       .from('documents')
//       .select('id, file_name, file_type, size')
//       .eq('cours_id', coursId)

//     if (error || !documents) {
//       console.error('Erreur récupération documents:', error)
//       return { count: 0, list: [] }
//     }

//     return {
//       count: documents.length,
//       list: documents.map(doc => ({
//         id: doc.id,
//         name: doc.file_name,
//         type: doc.file_type,
//         size: doc.size
//       }))
//     }
//   }

//   /**
//    * Extrait les concepts clés d'un ensemble de chunks
//    */
//   static extractKeyConcepts(chunks: EnrichedDocumentChunk[]): string[] {
//     const concepts = new Set<string>()
    
//     const conceptIndicators = [
//       'définition', 'concept', 'principe', 'théorie', 'loi',
//       'est', 'sont', 'signifie', 'désigne', 'correspond',
//       'important', 'essentiel', 'fondamental', 'clé'
//     ]
    
//     chunks.forEach(chunk => {
//       const content = chunk.content_chunk
//       const sentences = content.split(/[.!?]+/)
      
//       sentences.forEach(sentence => {
//         const lowerSentence = sentence.toLowerCase()
//         conceptIndicators.forEach(indicator => {
//           if (lowerSentence.includes(indicator)) {
//             const words = sentence.trim().split(/\s+/).slice(0, 10)
//             const concept = words.join(' ')
//             if (concept.length > 10 && concept.length < 150) {
//               concepts.add(concept)
//             }
//           }
//         })
//       })
      
//       // Extraire le texte en gras (markdown)
//       const boldMatches = content.match(/\*\*([^*]+)\*\*/g)
//       if (boldMatches) {
//         boldMatches.forEach(match => {
//           concepts.add(match.replace(/\*\*/g, ''))
//         })
//       }
//     })
    
//     return Array.from(concepts).slice(0, 15)
//   }

//   /**
//    * Extrait des mots-clés pertinents des chunks
//    */
//   static extractKeywords(chunks: EnrichedDocumentChunk[]): string[] {
//     const keywords = new Set<string>()
//     const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'et', 'ou', 'de', 'du', 'à', 'pour', 'dans', 'sur', 'avec', 'par', 'en', 'au', 'aux']
    
//     chunks.forEach(chunk => {
//       const words = chunk.content_chunk
//         .toLowerCase()
//         .replace(/[^\w\séèêëàâîïôûùç]/g, ' ')
//         .split(/\s+/)
//         .filter(word => word.length > 4 && !stopWords.includes(word))
      
//       const wordFreq: Record<string, number> = {}
//       words.forEach(word => {
//         wordFreq[word] = (wordFreq[word] || 0) + 1
//       })
      
//       Object.entries(wordFreq)
//         .filter(([_, count]) => count >= 2)
//         .forEach(([word]) => keywords.add(word))
//     })
    
//     return Array.from(keywords).slice(0, 20)
//   }
// }
// services/ragService.ts - Version corrigée avec types explicites

import { supabase } from '@/lib/supabase'

// Types
export interface DocumentChunk {
  id: string
  content_chunk: string
  doc_id: string
  cours_id: string
  chunk_index?: number
  similarity?: number
  file_name?: string
  document_info?: DocumentInfo | null
}

export interface DocumentInfo {
  id: string
  file_name: string
  file_type: string
  size?: number
}

export interface DocumentSummary {
  count: number
  list: Array<{
    id: string
    name: string
    type: string
    size?: number
  }>
}

export interface EnrichedDocumentChunk extends DocumentChunk {
  document_info: DocumentInfo | null
  file_name: string
}

interface ChunkForContext {
  content: string
  index?: number
  similarity?: number
}

export class RAGService {
  private static readonly OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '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'
  private static readonly SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  private static readonly EMBEDDING_MODEL = 'openai/text-embedding-3-large'

  /**
   * Crée un embedding vectoriel pour une requête via OpenRouter
   */
  static async createQueryEmbedding(query: string): Promise<number[] | null> {
    try {
      console.log('🔢 Création embedding pour:', query.substring(0, 100))
      
      const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.SITE_URL,
          'X-Title': 'AI Tutor - Embeddings'
        },
        body: JSON.stringify({
          model: this.EMBEDDING_MODEL,
          input: query
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Erreur API embedding:', response.status, errorText)
        throw new Error(`Erreur création embedding: ${response.status}`)
      }

      const data = await response.json()
      return data.data[0].embedding
    } catch (error) {
      console.error('❌ Erreur création embedding:', error)
      return null
    }
  }

  /**
   * Recherche les chunks pertinents pour un cours par similarité vectorielle
   */
  static async searchRelevantChunks(
    coursId: string, 
    query: string, 
    limit: number = 10
  ): Promise<EnrichedDocumentChunk[]> {
    try {
      console.log('🔍 Recherche vectorielle pour cours:', coursId)
      
      // Créer l'embedding de la requête
      const queryEmbedding = await this.createQueryEmbedding(query)
      
      if (!queryEmbedding) {
        console.log('⚠️ Fallback à la recherche textuelle')
        return await this.searchTextualChunks(coursId, query, limit)
      }

      // Recherche par similarité vectorielle via RPC Supabase
      const { data: chunks, error } = await supabase.rpc('match_document_chunks', {
        query_embedding: queryEmbedding,
        match_threshold: 0.3,
        match_count: limit,
        cours_filter: coursId
      })

      if (error) {
        console.error('❌ Erreur recherche vectorielle:', error)
        return await this.searchTextualChunks(coursId, query, limit)
      }

      console.log(`📄 ${chunks?.length || 0} chunks trouvés par recherche vectorielle`)

      // Enrichir les chunks avec les informations des documents
      if (chunks && chunks.length > 0) {
        return await this.enrichChunksWithDocumentInfo(chunks as DocumentChunk[])
      }

      return []
    } catch (error) {
      console.error('❌ Erreur recherche chunks:', error)
      return []
    }
  }

  /**
   * Recherche textuelle (fallback quand l'embedding échoue)
   */
  static async searchTextualChunks(
    coursId: string, 
    query: string, 
    limit: number = 10
  ): Promise<EnrichedDocumentChunk[]> {
    console.log('📝 Recherche textuelle pour:', query.substring(0, 100))
    
    const { data, error } = await supabase
      .from('document_chunks')
      .select('*')
      .eq('cours_id', coursId)
      .textSearch('content_chunk', query, {
        config: 'french',
        type: 'websearch'
      })
      .limit(limit)

    if (error) {
      console.error('Erreur recherche textuelle:', error)
      return []
    }

    console.log(`📄 ${data?.length || 0} chunks trouvés par recherche textuelle`)

    if (data && data.length > 0) {
      return await this.enrichChunksWithDocumentInfo(data as DocumentChunk[])
    }

    return []
  }

  /**
   * Enrichit les chunks avec les informations des documents associés
   */
  private static async enrichChunksWithDocumentInfo(
    chunks: DocumentChunk[]
  ): Promise<EnrichedDocumentChunk[]> {
    // Filtrer les doc_ids valides
    const docIdsArray: string[] = []
    chunks.forEach((chunk: DocumentChunk) => {
      if (chunk.doc_id && !docIdsArray.includes(chunk.doc_id)) {
        docIdsArray.push(chunk.doc_id)
      }
    })
    
    if (docIdsArray.length === 0) {
      return chunks.map((chunk: DocumentChunk) => ({
        ...chunk,
        document_info: null,
        file_name: 'Document sans nom'
      }))
    }

    const { data: documents } = await supabase
      .from('documents')
      .select('id, file_name, file_type')
      .in('id', docIdsArray)
    
    const docMap: Record<string, DocumentInfo> = {}
    if (documents) {
      documents.forEach((doc: any) => {
        docMap[doc.id] = doc as DocumentInfo
      })
    }
    
    const enrichedChunks: EnrichedDocumentChunk[] = chunks.map((chunk: DocumentChunk) => ({
      ...chunk,
      document_info: docMap[chunk.doc_id] || null,
      file_name: docMap[chunk.doc_id]?.file_name || 'Document sans nom'
    }))
    
    console.log('📚 Chunks enrichis:', enrichedChunks.map((c: EnrichedDocumentChunk) => ({
      doc_id: c.doc_id,
      file_name: c.file_name,
      similarity: c.similarity
    })))
    
    return enrichedChunks
  }

  /**
   * Récupère tous les chunks d'un cours (échantillon)
   */
  static async getAllChunks(coursId: string, limit: number = 20): Promise<EnrichedDocumentChunk[]> {
    const { data, error } = await supabase
      .from('document_chunks')
      .select(`
        *,
        documents:doc_id (
          id,
          file_name,
          file_type
        )
      `)
      .eq('cours_id', coursId)
      .limit(limit)

    if (error) {
      console.error('Erreur récupération tous les chunks:', error)
      return []
    }

    return (data || []).map((chunk: any) => ({
      ...chunk,
      file_name: chunk.documents?.file_name || 'Document sans nom',
      document_info: chunk.documents || null
    }))
  }

  /**
   * Formate les chunks pour le contexte LLM (regroupé par document)
   */
  static formatChunksForContext(chunks: EnrichedDocumentChunk[]): string {
    if (!chunks || chunks.length === 0) {
      return "Aucun document disponible pour ce cours."
    }

    console.log('🎨 Formatage de', chunks.length, 'chunks pour le contexte')
    
    // Grouper par document (utilisation de Map)
    const chunksByDoc = new Map<string, ChunkForContext[]>()
    
    chunks.forEach((chunk: EnrichedDocumentChunk) => {
      const docName: string = chunk.file_name || chunk.document_info?.file_name || `Document ${chunk.doc_id}`
      if (!chunksByDoc.has(docName)) {
        chunksByDoc.set(docName, [])
      }
      const docChunks: ChunkForContext[] | undefined = chunksByDoc.get(docName)
      if (docChunks) {
        docChunks.push({
          content: chunk.content_chunk,
          index: chunk.chunk_index,
          similarity: chunk.similarity
        })
      }
    })

    // Formater le contexte
    let formattedContext = `📚 CONTENU DES DOCUMENTS DISPONIBLES (${chunksByDoc.size} document(s)):\n\n`
    
    let docCounter = 1
    
    // Utiliser Array.from pour éviter les problèmes d'itération
    const entries = Array.from(chunksByDoc.entries())
    for (let i = 0; i < entries.length; i++) {
      const docName: string = entries[i][0]
      const docChunks: ChunkForContext[] = entries[i][1]
      
      formattedContext += `${'='.repeat(40)}\n`
      formattedContext += `📄 DOCUMENT ${docCounter} : ${docName}\n`
      formattedContext += `${'='.repeat(40)}\n\n`
      
      // Trier par index (avec types explicites)
      docChunks.sort((a: ChunkForContext, b: ChunkForContext): number => {
        return (a.index || 0) - (b.index || 0)
      })
      
      docChunks.forEach((chunk: ChunkForContext, idx: number) => {
        formattedContext += `[Extrait ${idx + 1}]`
        if (chunk.similarity) {
          formattedContext += ` (pertinence: ${(chunk.similarity * 100).toFixed(1)}%)`
        }
        formattedContext += `:\n${chunk.content}\n\n`
      })
      
      formattedContext += `---\n\n`
      docCounter++
    }
    
    return formattedContext
  }

  /**
   * Formate les chunks avec références numériques
   */
  static formatChunksForContextWithReferences(chunks: EnrichedDocumentChunk[]): string {
    if (!chunks || chunks.length === 0) {
      return "Aucun document disponible pour ce cours."
    }

    return chunks.map((chunk: EnrichedDocumentChunk, index: number) => {
      const docName: string = chunk.file_name || chunk.document_info?.file_name || 'Document'
      return `[Document ${index + 1} - ${docName}]:\n${chunk.content_chunk}`
    }).join('\n\n---\n\n')
  }

  /**
   * Obtient un résumé des documents disponibles pour un cours
   */
  static async getDocumentsSummary(coursId: string): Promise<DocumentSummary> {
    const { data: documents, error } = await supabase
      .from('documents')
      .select('id, file_name, file_type, size')
      .eq('cours_id', coursId)

    if (error || !documents) {
      console.error('Erreur récupération documents:', error)
      return { count: 0, list: [] }
    }

    return {
      count: documents.length,
      list: documents.map((doc: any) => ({
        id: doc.id,
        name: doc.file_name,
        type: doc.file_type,
        size: doc.size
      }))
    }
  }

  /**
   * Extrait les concepts clés d'un ensemble de chunks
   */
  static extractKeyConcepts(chunks: EnrichedDocumentChunk[]): string[] {
    const concepts: string[] = []
    
    const conceptIndicators: string[] = [
      'définition', 'concept', 'principe', 'théorie', 'loi',
      'est', 'sont', 'signifie', 'désigne', 'correspond',
      'important', 'essentiel', 'fondamental', 'clé'
    ]
    
    chunks.forEach((chunk: EnrichedDocumentChunk) => {
      const content: string = chunk.content_chunk
      const sentences: string[] = content.split(/[.!?]+/)
      
      sentences.forEach((sentence: string) => {
        const lowerSentence: string = sentence.toLowerCase()
        
        // Vérifier si la phrase contient un indicateur de concept
        let hasIndicator = false
        for (let i = 0; i < conceptIndicators.length; i++) {
          if (lowerSentence.includes(conceptIndicators[i])) {
            hasIndicator = true
            break
          }
        }
        
        if (hasIndicator) {
          const words: string[] = sentence.trim().split(/\s+/).slice(0, 10)
          const concept: string = words.join(' ')
          if (concept.length > 10 && concept.length < 150) {
            // Éviter les doublons
            if (!concepts.includes(concept)) {
              concepts.push(concept)
            }
          }
        }
      })
      
      // Extraire le texte en gras (markdown)
      const boldMatches: RegExpMatchArray | null = content.match(/\*\*([^*]+)\*\*/g)
      if (boldMatches) {
        boldMatches.forEach((match: string) => {
          const cleanMatch: string = match.replace(/\*\*/g, '')
          if (!concepts.includes(cleanMatch)) {
            concepts.push(cleanMatch)
          }
        })
      }
    })
    
    return concepts.slice(0, 15)
  }

  /**
   * Extrait des mots-clés pertinents des chunks
   */
  static extractKeywords(chunks: EnrichedDocumentChunk[]): string[] {
    const keywords: string[] = []
    const stopWords: string[] = [
      'le', 'la', 'les', 'un', 'une', 'des', 'et', 'ou', 'de', 'du', 
      'à', 'pour', 'dans', 'sur', 'avec', 'par', 'en', 'au', 'aux'
    ]
    
    chunks.forEach((chunk: EnrichedDocumentChunk) => {
      const words: string[] = chunk.content_chunk
        .toLowerCase()
        .replace(/[^\w\séèêëàâîïôûùç]/g, ' ')
        .split(/\s+/)
        .filter((word: string) => word.length > 4 && !stopWords.includes(word))
      
      const wordFreq: Record<string, number> = {}
      words.forEach((word: string) => {
        wordFreq[word] = (wordFreq[word] || 0) + 1
      })
      
      // Ajouter les mots qui apparaissent au moins 2 fois
      Object.keys(wordFreq).forEach((word: string) => {
        if (wordFreq[word] >= 2 && !keywords.includes(word)) {
          keywords.push(word)
        }
      })
    })
    
    return keywords.slice(0, 20)
  }
}