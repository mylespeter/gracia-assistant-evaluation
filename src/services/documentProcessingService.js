
// // // services/documentProcessingService.js
// // import { supabase } from '@/lib/supabase'
// // import * as XLSX from 'xlsx'
// // import mammoth from 'mammoth'

// // // Import conditionnel pour pdfjs-dist (côté client seulement)
// // let pdfjsLib = null;

// // if (typeof window !== 'undefined') {
// //   // Importer côté client seulement
// //   import('pdfjs-dist').then((module) => {
// //     pdfjsLib = module;
// //   });
// // }

// // export class DocumentProcessingService {
// //   // Extraire le texte d'un fichier PDF avec pdfjs-dist
// //   static async extractTextFromPDF(arrayBuffer) {
// //     if (!pdfjsLib && typeof window !== 'undefined') {
// //       // Charger dynamiquement
// //       const module = await import('pdfjs-dist');
// //       pdfjsLib = module;
// //     }

// //     if (!pdfjsLib) {
// //       throw new Error('PDF.js non disponible');
// //     }

// //     // Configurer pdfjs-dist
// //     pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// //     const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
// //     const pdf = await loadingTask.promise;
    
// //     let fullText = '';
    
// //     for (let i = 1; i <= pdf.numPages; i++) {
// //       const page = await pdf.getPage(i);
// //       const textContent = await page.getTextContent();
// //       const pageText = textContent.items
// //         .map((item) => item.str)
// //         .join(' ');
// //       fullText += pageText + '\n\n';
// //     }
    
// //     return fullText;
// //   }

// //   // Extraire le texte d'un fichier Word avec mammoth
// //   static async extractTextFromWord(arrayBuffer) {
// //     try {
// //       const result = await mammoth.extractRawText({ 
// //         arrayBuffer: arrayBuffer 
// //       });
// //       return result.value || '';
// //     } catch (error) {
// //       console.error('Erreur extraction Word:', error);
// //       throw new Error('Impossible d\'extraire le texte du fichier Word');
// //     }
// //   }

// //   // Extraire le texte d'un fichier Excel
// //   static async extractTextFromExcel(arrayBuffer) {
// //     try {
// //       const workbook = XLSX.read(arrayBuffer, { type: 'array' });
// //       const sheetsText = workbook.SheetNames.map(name => {
// //         const worksheet = workbook.Sheets[name];
// //         const csv = XLSX.utils.sheet_to_csv(worksheet);
// //         return `Feuille: ${name}\n${csv}`;
// //       }).join('\n\n');
// //       return sheetsText;
// //     } catch (error) {
// //       console.error('Erreur extraction Excel:', error);
// //       throw new Error('Impossible d\'extraire le texte du fichier Excel');
// //     }
// //   }

// //   // Extraire le texte d'un fichier PowerPoint (PPTX) - version browser-friendly
// //   static async extractTextFromPowerPoint(arrayBuffer) {
// //     try {
// //       // Utiliser l'API FileReader pour lire le fichier comme une archive zip
// //       // Les fichiers PPTX sont essentiellement des archives zip contenant des XML
      
// //       // Charger JSZip dynamiquement (côté client seulement)
// //       let JSZip;
// //       if (typeof window !== 'undefined') {
// //         const module = await import('jszip');
// //         JSZip = module.default || module;
// //       } else {
// //         throw new Error('JSZip n\'est disponible que côté client');
// //       }

// //       // Charger le fichier PowerPoint comme une archive zip
// //       const zip = new JSZip();
// //       await zip.loadAsync(arrayBuffer);
      
// //       // Trouver tous les fichiers de slides (ils sont dans ppt/slides/slideX.xml)
// //       const slideFiles = Object.keys(zip.files)
// //         .filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'))
// //         .sort((a, b) => {
// //           const numA = parseInt(a.match(/slide(\d+)\.xml/)[1]);
// //           const numB = parseInt(b.match(/slide(\d+)\.xml/)[1]);
// //           return numA - numB;
// //         });

// //       if (slideFiles.length === 0) {
// //         throw new Error('Aucune diapositive trouvée dans le PowerPoint');
// //       }

// //       let fullText = '';
// //       let slideCount = 0;

// //       // Traiter chaque diapositive
// //       for (const slideFile of slideFiles) {
// //         slideCount++;
// //         const slideXml = await zip.files[slideFile].async('text');
        
// //         // Extraire le texte des balises <a:t> (texte) et <a:p> (paragraphes)
// //         const textMatches = [];
        
// //         // Pattern pour capturer le texte dans les balises a:t
// //         const textRegex = /<a:t[^>]*>([^<]+)<\/a:t>/g;
// //         let match;
        
// //         while ((match = textRegex.exec(slideXml)) !== null) {
// //           // Décoder les entités XML
// //           const text = match[1]
// //             .replace(/&lt;/g, '<')
// //             .replace(/&gt;/g, '>')
// //             .replace(/&amp;/g, '&')
// //             .replace(/&quot;/g, '"')
// //             .replace(/&apos;/g, "'")
// //             .trim();
          
// //           if (text) {
// //             textMatches.push(text);
// //           }
// //         }

// //         if (textMatches.length > 0) {
// //           fullText += `\n--- Diapositive ${slideCount} ---\n\n`;
// //           fullText += textMatches.join(' ') + '\n\n';
// //         }

// //         // Essayer d'extraire aussi des notes si présentes
// //         const notesMatch = slideXml.match(/<p:notes>([\s\S]*?)<\/p:notes>/);
// //         if (notesMatch) {
// //           const notesText = notesMatch[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
// //           if (notesText) {
// //             fullText += `Notes: ${notesText}\n\n`;
// //           }
// //         }
// //       }

// //       if (!fullText.trim()) {
// //         throw new Error('Aucun texte trouvé dans les diapositives');
// //       }

// //       console.log(`✅ Texte PowerPoint extrait: ${fullText.length} caractères (${slideCount} diapositives)`);
// //       return fullText.trim();

// //     } catch (error) {
// //       console.error('Erreur extraction PowerPoint:', error);
      
// //       // Méthode de secours : extraction encore plus simple
// //       try {
// //         console.log('Tentative de secours avec extraction basique...');
        
// //         // Approche alternative : chercher tout le texte entre balises
// //         const textDecoder = new TextDecoder('utf-8');
// //         const text = textDecoder.decode(arrayBuffer.slice(0, Math.min(arrayBuffer.byteLength, 1000000))); // Lire max 1MB
        
// //         // Chercher des patterns de texte (c'est approximatif mais peut fonctionner)
// //         const textPattern = /[A-Za-zÀ-ÖØ-öø-ÿ0-9\s.,;:!?()\-]{20,}/g;
// //         const matches = text.match(textPattern) || [];
        
// //         if (matches.length > 0) {
// //           return matches.join('\n\n');
// //         }
        
// //         throw new Error('Impossible d\'extraire le texte du PowerPoint');
// //       } catch (fallbackError) {
// //         console.error('Échec de la méthode de secours:', fallbackError);
// //         throw new Error('Impossible d\'extraire le texte du fichier PowerPoint');
// //       }
// //     }
// //   }

// //   // Extraire le texte d'un fichier
// //   static async extractTextFromFile(file) {
// //     const arrayBuffer = await file.arrayBuffer();
    
// //     console.log('Extraction texte pour type:', file.type);
    
// //     try {
// //       if (file.type === 'application/pdf') {
// //         return await this.extractTextFromPDF(arrayBuffer);
// //       } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
// //         return await this.extractTextFromWord(arrayBuffer);
// //       } else if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
// //                  file.type === 'application/vnd.ms-excel') {
// //         return await this.extractTextFromExcel(arrayBuffer);
// //       } else if (file.type === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' ||
// //                  file.type === 'application/vnd.ms-powerpoint') {
// //         return await this.extractTextFromPowerPoint(arrayBuffer);
// //       } else if (file.type === 'text/plain') {
// //         const decoder = new TextDecoder('utf-8');
// //         return decoder.decode(arrayBuffer);
// //       } else {
// //         throw new Error(`Format non supporté: ${file.type}`);
// //       }
// //     } catch (error) {
// //       console.error('Erreur extraction texte:', error);
// //       throw new Error(`Impossible d'extraire le texte de ce fichier: ${error.message || 'Erreur inconnue'}`);
// //     }
// //   }

// //   // Découper le texte en chunks avec overlap
// //   static chunkText(text, chunkSize = 1000, overlap = 200) {
// //     console.log(`Découpage texte (${text.length} caractères) en chunks...`);
    
// //     const chunks = [];
// //     let index = 0;
    
// //     for (let i = 0; i < text.length; i += chunkSize - overlap) {
// //       const chunk = text.substring(i, i + chunkSize);
// //       if (chunk.trim()) {
// //         chunks.push({
// //           text: chunk,
// //           index: index++
// //         });
// //       }
// //     }
    
// //     console.log(`${chunks.length} chunks créés`);
// //     return chunks;
// //   }

// //   // Créer embedding avec OpenRouter - text-embedding-large
// //   static async createEmbedding(text) {
// //     try {
// //       const maxLength = 8000;
// //       const textForEmbedding = text.length > maxLength ? 
// //         text.substring(0, maxLength) : text;

// //       if (!textForEmbedding.trim()) {
// //         console.warn('Texte vide pour embedding');
// //         return null;
// //       }

// //       console.log('Création embedding pour texte de', textForEmbedding.length, 'caractères');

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
// //           input: textForEmbedding
// //         })
// //       });

// //       if (!response.ok) {
// //         const errorText = await response.text();
// //         console.error('Erreur OpenRouter:', response.status, errorText);
// //         throw new Error(`Erreur API OpenRouter: ${response.status} - ${errorText}`);
// //       }

// //       const data = await response.json();
      
// //       if (!data.data || !data.data[0] || !data.data[0].embedding) {
// //         console.error('Format de réponse OpenRouter invalide:', data);
// //         throw new Error('Format de réponse OpenRouter invalide');
// //       }

// //       console.log('Embedding créé avec succès, dimensions:', data.data[0].embedding.length);
// //       return data.data[0].embedding;
// //     } catch (error) {
// //       console.error('Erreur création embedding:', error);
// //       return null;
// //     }
// //   }

// //   // Traiter un document complet: extraction, chunking, embeddings
// //   static async processDocument(file, docId, coursId) {
// //     try {
// //       console.log('🚀 Début traitement document:', file.name);
      
// //       // 1. Extraire le texte
// //       console.log('📄 Étape 1: Extraction du texte...');
// //       const textContent = await this.extractTextFromFile(file);
      
// //       if (!textContent.trim()) {
// //         throw new Error('Aucun texte extrait du document');
// //       }
      
// //       console.log('✅ Texte extrait:', textContent.length, 'caractères');

// //       // 2. Découper en chunks
// //       console.log('✂️ Étape 2: Découpage en chunks...');
// //       const chunks = this.chunkText(textContent);
      
// //       if (chunks.length === 0) {
// //         throw new Error('Aucun chunk créé');
// //       }

// //       console.log(`✅ ${chunks.length} chunks créés`);

// //       // 3. Créer les embeddings et sauvegarder
// //       console.log('🧠 Étape 3: Création des embeddings...');
// //       let successfulChunks = 0;
// //       let failedChunks = 0;

// //       for (let i = 0; i < chunks.length; i++) {
// //         const chunk = chunks[i];
        
// //         try {
// //           const embedding = await this.createEmbedding(chunk.text);
          
// //           if (embedding) {
// //             const { error } = await supabase
// //               .from('document_chunks')
// //               .insert({
// //                 doc_id: docId,
// //                 cours_id: coursId,
// //                 content_chunk: chunk.text,
// //                 embedding_vector: embedding,
// //                 chunk_index: chunk.index
// //               });

// //             if (error) {
// //               console.error(`❌ Erreur insertion chunk ${chunk.index}:`, error);
// //               failedChunks++;
// //             } else {
// //               console.log(`✅ Chunk ${chunk.index} inséré avec succès`);
// //               successfulChunks++;
// //             }
// //           } else {
// //             console.warn(`⚠️ Embedding vide pour chunk ${chunk.index}`);
// //             failedChunks++;
// //           }
// //         } catch (error) {
// //           console.error(`❌ Erreur traitement chunk ${chunk.index}:`, error);
// //           failedChunks++;
// //         }
        
// //         if (i < chunks.length - 1) {
// //           await new Promise(resolve => setTimeout(resolve, 1000));
// //         }
// //       }

// //       console.log(`📊 Résumé: ${successfulChunks} chunks réussis, ${failedChunks} échecs`);

// //       if (successfulChunks === 0) {
// //         throw new Error('Aucun chunk n\'a pu être traité avec succès');
// //       }

// //       return {
// //         chunksCount: successfulChunks,
// //         success: true,
// //         error: failedChunks > 0 ? 
// //           `${failedChunks} chunks n'ont pas pu être traités` : undefined
// //       };

// //     } catch (error) {
// //       console.error('❌ Erreur traitement document:', error);
// //       return {
// //         chunksCount: 0,
// //         success: false,
// //         error: error.message || 'Erreur inconnue'
// //       };
// //     }
// //   }

// //   // Vérifier les chunks d'un document
// //   static async getDocumentChunks(docId) {
// //     const { data, error } = await supabase
// //       .from('document_chunks')
// //       .select('*')
// //       .eq('doc_id', docId)
// //       .order('chunk_index', { ascending: true });

// //     if (error) throw error;
// //     return data || [];
// //   }

// //   // Supprimer tous les chunks d'un document
// //   static async deleteDocumentChunks(docId) {
// //     const { error } = await supabase
// //       .from('document_chunks')
// //       .delete()
// //       .eq('doc_id', docId);

// //     if (error) throw error;
// //   }
// // }

// // services/documentProcessingService.js
// import { supabase } from '@/lib/supabase'
// import * as XLSX from 'xlsx'
// import mammoth from 'mammoth'

// // Import conditionnel pour pdfjs-dist (côté client seulement)
// let pdfjsLib = null;

// if (typeof window !== 'undefined') {
//   // Importer côté client seulement
//   import('pdfjs-dist').then((module) => {
//     pdfjsLib = module;
//   });
// }

// export class DocumentProcessingService {
//   // Extraire le texte d'un fichier PDF avec pdfjs-dist
//   static async extractTextFromPDF(arrayBuffer) {
//     if (!pdfjsLib && typeof window !== 'undefined') {
//       // Charger dynamiquement
//       const module = await import('pdfjs-dist');
//       pdfjsLib = module;
//     }

//     if (!pdfjsLib) {
//       throw new Error('PDF.js non disponible');
//     }

//     // Configurer pdfjs-dist
//     pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

//     const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
//     const pdf = await loadingTask.promise;
    
//     let fullText = '';
    
//     for (let i = 1; i <= pdf.numPages; i++) {
//       const page = await pdf.getPage(i);
//       const textContent = await page.getTextContent();
//       const pageText = textContent.items
//         .map((item) => item.str)
//         .join(' ');
//       fullText += pageText + '\n\n';
//     }
    
//     return fullText;
//   }

//   // Extraire le texte d'un fichier Word avec mammoth
//   static async extractTextFromWord(arrayBuffer) {
//     try {
//       const result = await mammoth.extractRawText({ 
//         arrayBuffer: arrayBuffer 
//       });
//       return result.value || '';
//     } catch (error) {
//       console.error('Erreur extraction Word:', error);
//       throw new Error('Impossible d\'extraire le texte du fichier Word');
//     }
//   }

//   // Extraire le texte d'un fichier Excel
//   static async extractTextFromExcel(arrayBuffer) {
//     try {
//       const workbook = XLSX.read(arrayBuffer, { type: 'array' });
//       const sheetsText = workbook.SheetNames.map(name => {
//         const worksheet = workbook.Sheets[name];
//         const csv = XLSX.utils.sheet_to_csv(worksheet);
//         return `Feuille: ${name}\n${csv}`;
//       }).join('\n\n');
//       return sheetsText;
//     } catch (error) {
//       console.error('Erreur extraction Excel:', error);
//       throw new Error('Impossible d\'extraire le texte du fichier Excel');
//     }
//   }

//   // Extraire le texte d'un fichier PowerPoint (PPTX) - version browser-friendly
//   static async extractTextFromPowerPoint(arrayBuffer) {
//     try {
//       // Utiliser l'API FileReader pour lire le fichier comme une archive zip
//       // Les fichiers PPTX sont essentiellement des archives zip contenant des XML
      
//       // Charger JSZip dynamiquement (côté client seulement)
//       let JSZip;
//       if (typeof window !== 'undefined') {
//         const module = await import('jszip');
//         JSZip = module.default || module;
//       } else {
//         throw new Error('JSZip n\'est disponible que côté client');
//       }

//       // Charger le fichier PowerPoint comme une archive zip
//       const zip = new JSZip();
//       await zip.loadAsync(arrayBuffer);
      
//       // Trouver tous les fichiers de slides (ils sont dans ppt/slides/slideX.xml)
//       const slideFiles = Object.keys(zip.files)
//         .filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'))
//         .sort((a, b) => {
//           const numA = parseInt(a.match(/slide(\d+)\.xml/)[1]);
//           const numB = parseInt(b.match(/slide(\d+)\.xml/)[1]);
//           return numA - numB;
//         });

//       if (slideFiles.length === 0) {
//         throw new Error('Aucune diapositive trouvée dans le PowerPoint');
//       }

//       let fullText = '';
//       let slideCount = 0;

//       // Traiter chaque diapositive
//       for (const slideFile of slideFiles) {
//         slideCount++;
//         const slideXml = await zip.files[slideFile].async('text');
        
//         // Extraire le texte des balises <a:t> (texte) et <a:p> (paragraphes)
//         const textMatches = [];
        
//         // Pattern pour capturer le texte dans les balises a:t
//         const textRegex = /<a:t[^>]*>([^<]+)<\/a:t>/g;
//         let match;
        
//         while ((match = textRegex.exec(slideXml)) !== null) {
//           // Décoder les entités XML
//           const text = match[1]
//             .replace(/&lt;/g, '<')
//             .replace(/&gt;/g, '>')
//             .replace(/&amp;/g, '&')
//             .replace(/&quot;/g, '"')
//             .replace(/&apos;/g, "'")
//             .trim();
          
//           if (text) {
//             textMatches.push(text);
//           }
//         }

//         if (textMatches.length > 0) {
//           fullText += `\n--- Diapositive ${slideCount} ---\n\n`;
//           fullText += textMatches.join(' ') + '\n\n';
//         }

//         // Essayer d'extraire aussi des notes si présentes
//         const notesMatch = slideXml.match(/<p:notes>([\s\S]*?)<\/p:notes>/);
//         if (notesMatch) {
//           const notesText = notesMatch[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
//           if (notesText) {
//             fullText += `Notes: ${notesText}\n\n`;
//           }
//         }
//       }

//       if (!fullText.trim()) {
//         throw new Error('Aucun texte trouvé dans les diapositives');
//       }

//       console.log(`✅ Texte PowerPoint extrait: ${fullText.length} caractères (${slideCount} diapositives)`);
//       return fullText.trim();

//     } catch (error) {
//       console.error('Erreur extraction PowerPoint:', error);
      
//       // Méthode de secours : extraction encore plus simple
//       try {
//         console.log('Tentative de secours avec extraction basique...');
        
//         // Approche alternative : chercher tout le texte entre balises
//         const textDecoder = new TextDecoder('utf-8');
//         const text = textDecoder.decode(arrayBuffer.slice(0, Math.min(arrayBuffer.byteLength, 1000000))); // Lire max 1MB
        
//         // Chercher des patterns de texte (c'est approximatif mais peut fonctionner)
//         const textPattern = /[A-Za-zÀ-ÖØ-öø-ÿ0-9\s.,;:!?()\-]{20,}/g;
//         const matches = text.match(textPattern) || [];
        
//         if (matches.length > 0) {
//           return matches.join('\n\n');
//         }
        
//         throw new Error('Impossible d\'extraire le texte du PowerPoint');
//       } catch (fallbackError) {
//         console.error('Échec de la méthode de secours:', fallbackError);
//         throw new Error('Impossible d\'extraire le texte du fichier PowerPoint');
//       }
//     }
//   }

//   // NOUVEAU: Extraire le texte d'une image avec Tesseract.js (OCR)
//   static async extractTextFromImage(arrayBuffer, fileType) {
//     try {
//       console.log('🖼️ Début extraction OCR de l\'image...');
      
//       // Charger Tesseract.js dynamiquement
//       let Tesseract;
//       if (typeof window !== 'undefined') {
//         const module = await import('tesseract.js');
//         Tesseract = module.default || module;
//       } else {
//         throw new Error('Tesseract.js n\'est disponible que côté client');
//       }

//       // Convertir ArrayBuffer en Blob
//       const blob = new Blob([arrayBuffer], { type: fileType });
      
//       // Créer une URL pour le blob
//       const imageUrl = URL.createObjectURL(blob);
      
//       console.log('🔍 Lancement de l\'OCR...');
      
//       // Effectuer l'OCR avec Tesseract
//       const result = await Tesseract.recognize(
//         imageUrl,
//         'fra+eng', // Support français et anglais
//         {
//           logger: (m) => {
//             if (m.status === 'recognizing text') {
//               console.log(`📊 Progression OCR: ${Math.round(m.progress * 100)}%`);
//             }
//           }
//         }
//       );
      
//       // Nettoyer l'URL
//       URL.revokeObjectURL(imageUrl);
      
//       const extractedText = result.data.text;
      
//       if (!extractedText.trim()) {
//         // Si aucun texte n'est extrait, créer une description basique
//         console.warn('⚠️ Aucun texte extrait de l\'image, création d\'une description basique');
//         return this.createImageDescription(fileType, arrayBuffer);
//       }
      
//       console.log(`✅ Texte extrait de l'image: ${extractedText.length} caractères`);
//       console.log(`📈 Confiance OCR: ${Math.round(result.data.confidence)}%`);
      
//       // Ajouter des métadonnées sur l'image
//       const metadataText = `[Image de type ${fileType} analysée par OCR. Confiance: ${Math.round(result.data.confidence)}%]\n\n${extractedText}`;
      
//       return metadataText;
      
//     } catch (error) {
//       console.error('❌ Erreur OCR:', error);
      
//       // En cas d'échec de l'OCR, créer une description basique
//       console.log('🔄 Utilisation de la description basique comme fallback');
//       return this.createImageDescription(fileType, arrayBuffer);
//     }
//   }

//   // NOUVEAU: Créer une description basique pour une image (fallback)
//   static createImageDescription(fileType, arrayBuffer) {
//     const sizeInMB = (arrayBuffer.byteLength / (1024 * 1024)).toFixed(2);
//     const imageType = fileType.split('/')[1].toUpperCase();
    
//     return `[Image de type ${imageType} - Taille: ${sizeInMB} MB]
    
// Cette image fait partie du support de cours. Elle peut contenir:
// - Des diagrammes ou schémas explicatifs
// - Des illustrations pédagogiques
// - Des captures d'écran
// - Des formules mathématiques ou scientifiques

// Pour une analyse plus détaillée du contenu visuel, veuillez consulter l'image directement.`;
//   }

//   // NOUVEAU: Extraire le texte d'une archive ZIP/RAR
//   static async extractTextFromArchive(arrayBuffer) {
//     try {
//       console.log('📦 Extraction du contenu de l\'archive...');
      
//       // Charger JSZip dynamiquement
//       let JSZip;
//       if (typeof window !== 'undefined') {
//         const module = await import('jszip');
//         JSZip = module.default || module;
//       } else {
//         throw new Error('JSZip n\'est disponible que côté client');
//       }

//       const zip = new JSZip();
//       await zip.loadAsync(arrayBuffer);
      
//       let archiveContent = '[Archive contenant les fichiers suivants:]\n\n';
//       let extractedTexts = [];
      
//       // Lister et extraire le contenu des fichiers texte dans l'archive
//       const files = Object.keys(zip.files);
      
//       archiveContent += `Nombre total de fichiers: ${files.length}\n\n`;
      
//       for (const filename of files) {
//         const file = zip.files[filename];
        
//         // Ignorer les dossiers
//         if (file.dir) continue;
        
//         archiveContent += `- ${filename} (${(file._data.uncompressedSize / 1024).toFixed(2)} KB)\n`;
        
//         // Essayer d'extraire le texte des fichiers supportés
//         const ext = filename.split('.').pop()?.toLowerCase();
        
//         try {
//           const fileContent = await file.async('arraybuffer');
          
//           if (['txt', 'md', 'json', 'xml', 'csv'].includes(ext)) {
//             // Fichiers texte
//             const decoder = new TextDecoder('utf-8');
//             const text = decoder.decode(fileContent);
//             extractedTexts.push(`[Fichier: ${filename}]\n${text.substring(0, 5000)}`);
//           } else if (['pdf'].includes(ext)) {
//             // PDF dans l'archive
//             try {
//               const pdfText = await this.extractTextFromPDF(fileContent);
//               extractedTexts.push(`[PDF: ${filename}]\n${pdfText.substring(0, 5000)}`);
//             } catch (e) {
//               console.warn(`Impossible d'extraire le PDF ${filename}:`, e);
//             }
//           } else if (['docx'].includes(ext)) {
//             // Word dans l'archive
//             try {
//               const wordText = await this.extractTextFromWord(fileContent);
//               extractedTexts.push(`[Word: ${filename}]\n${wordText.substring(0, 5000)}`);
//             } catch (e) {
//               console.warn(`Impossible d'extraire le Word ${filename}:`, e);
//             }
//           }
//         } catch (e) {
//           console.warn(`Erreur lecture fichier ${filename}:`, e);
//         }
//       }
      
//       if (extractedTexts.length > 0) {
//         archiveContent += '\n\n--- Contenu extrait des fichiers ---\n\n';
//         archiveContent += extractedTexts.join('\n\n---\n\n');
//       } else {
//         archiveContent += '\n[Aucun contenu textuel n\'a pu être extrait de cette archive. Les fichiers peuvent être binaires ou dans un format non supporté.]';
//       }
      
//       console.log(`✅ Archive analysée: ${files.length} fichiers, ${extractedTexts.length} textes extraits`);
//       return archiveContent;
      
//     } catch (error) {
//       console.error('❌ Erreur extraction archive:', error);
//       return `[Archive - Impossible d'extraire le contenu: ${error.message}]
      
// Cette archive contient probablement des fichiers compressés. Pour analyser son contenu, veuillez extraire les fichiers manuellement.`;
//     }
//   }

//   // MODIFIÉ: Extraire le texte d'un fichier avec support des images et archives
//   static async extractTextFromFile(file) {
//     const arrayBuffer = await file.arrayBuffer();
    
//     console.log('📄 Extraction texte pour type:', file.type);
    
//     try {
//       // Documents texte
//       if (file.type === 'application/pdf') {
//         return await this.extractTextFromPDF(arrayBuffer);
//       } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
//                  file.type === 'application/msword') {
//         return await this.extractTextFromWord(arrayBuffer);
//       } else if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
//                  file.type === 'application/vnd.ms-excel') {
//         return await this.extractTextFromExcel(arrayBuffer);
//       } else if (file.type === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' ||
//                  file.type === 'application/vnd.ms-powerpoint') {
//         return await this.extractTextFromPowerPoint(arrayBuffer);
//       } else if (file.type === 'text/plain') {
//         const decoder = new TextDecoder('utf-8');
//         return decoder.decode(arrayBuffer);
//       } 
//       // NOUVEAU: Support des images
//       else if (file.type.startsWith('image/')) {
//         console.log('🖼️ Fichier image détecté, utilisation de l\'OCR...');
//         return await this.extractTextFromImage(arrayBuffer, file.type);
//       } 
//       // NOUVEAU: Support des archives
//       else if (file.type === 'application/zip' || 
//                file.type === 'application/x-rar-compressed' ||
//                file.name.endsWith('.zip') || 
//                file.name.endsWith('.rar')) {
//         console.log('📦 Fichier archive détecté...');
//         return await this.extractTextFromArchive(arrayBuffer);
//       } 
//       else {
//         throw new Error(`Format non supporté: ${file.type}`);
//       }
//     } catch (error) {
//       console.error('❌ Erreur extraction texte:', error);
//       throw new Error(`Impossible d'extraire le texte de ce fichier: ${error.message || 'Erreur inconnue'}`);
//     }
//   }

//   // Découper le texte en chunks avec overlap
//   static chunkText(text, chunkSize = 1000, overlap = 200) {
//     console.log(`✂️ Découpage texte (${text.length} caractères) en chunks...`);
    
//     const chunks = [];
//     let index = 0;
    
//     for (let i = 0; i < text.length; i += chunkSize - overlap) {
//       const chunk = text.substring(i, i + chunkSize);
//       if (chunk.trim()) {
//         chunks.push({
//           text: chunk,
//           index: index++
//         });
//       }
//     }
    
//     console.log(`✅ ${chunks.length} chunks créés`);
//     return chunks;
//   }

//   // Créer embedding avec OpenRouter - text-embedding-large
//   static async createEmbedding(text) {
//     try {
//       const maxLength = 8000;
//       const textForEmbedding = text.length > maxLength ? 
//         text.substring(0, maxLength) : text;

//       if (!textForEmbedding.trim()) {
//         console.warn('⚠️ Texte vide pour embedding');
//         return null;
//       }

//       console.log('🧠 Création embedding pour texte de', textForEmbedding.length, 'caractères');

//       const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY || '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'}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
//           'X-Title': 'AI Tutor'
//         },
//         body: JSON.stringify({
//           model: 'openai/text-embedding-3-large',
//           input: textForEmbedding
//         })
//       });

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('❌ Erreur OpenRouter:', response.status, errorText);
//         throw new Error(`Erreur API OpenRouter: ${response.status} - ${errorText}`);
//       }

//       const data = await response.json();
      
//       if (!data.data || !data.data[0] || !data.data[0].embedding) {
//         console.error('❌ Format de réponse OpenRouter invalide:', data);
//         throw new Error('Format de réponse OpenRouter invalide');
//       }

//       console.log('✅ Embedding créé avec succès, dimensions:', data.data[0].embedding.length);
//       return data.data[0].embedding;
//     } catch (error) {
//       console.error('❌ Erreur création embedding:', error);
//       return null;
//     }
//   }

//   // Traiter un document complet: extraction, chunking, embeddings
//   static async processDocument(file, docId, coursId) {
//     try {
//       console.log('🚀 Début traitement document:', file.name);
//       console.log('📊 Type de fichier:', file.type);
      
//       // 1. Extraire le texte
//       console.log('📄 Étape 1: Extraction du texte...');
//       const textContent = await this.extractTextFromFile(file);
      
//       if (!textContent.trim()) {
//         throw new Error('Aucun texte extrait du document');
//       }
      
//       console.log('✅ Texte extrait:', textContent.length, 'caractères');

//       // 2. Découper en chunks
//       console.log('✂️ Étape 2: Découpage en chunks...');
//       const chunks = this.chunkText(textContent);
      
//       if (chunks.length === 0) {
//         throw new Error('Aucun chunk créé');
//       }

//       console.log(`✅ ${chunks.length} chunks créés`);

//       // 3. Créer les embeddings et sauvegarder
//       console.log('🧠 Étape 3: Création des embeddings...');
//       let successfulChunks = 0;
//       let failedChunks = 0;

//       for (let i = 0; i < chunks.length; i++) {
//         const chunk = chunks[i];
        
//         try {
//           console.log(`🔄 Traitement chunk ${i + 1}/${chunks.length}...`);
//           const embedding = await this.createEmbedding(chunk.text);
          
//           if (embedding) {
//             const { error } = await supabase
//               .from('document_chunks')
//               .insert({
//                 doc_id: docId,
//                 cours_id: coursId,
//                 content_chunk: chunk.text,
//                 embedding_vector: embedding,
//                 chunk_index: chunk.index
//               });

//             if (error) {
//               console.error(`❌ Erreur insertion chunk ${chunk.index}:`, error);
//               failedChunks++;
//             } else {
//               console.log(`✅ Chunk ${chunk.index} inséré avec succès`);
//               successfulChunks++;
//             }
//           } else {
//             console.warn(`⚠️ Embedding vide pour chunk ${chunk.index}`);
//             failedChunks++;
//           }
//         } catch (error) {
//           console.error(`❌ Erreur traitement chunk ${chunk.index}:`, error);
//           failedChunks++;
//         }
        
//         // Pause entre les chunks pour éviter de surcharger l'API
//         if (i < chunks.length - 1) {
//           await new Promise(resolve => setTimeout(resolve, 1000));
//         }
//       }

//       console.log(`📊 Résumé: ${successfulChunks} chunks réussis, ${failedChunks} échecs`);

//       if (successfulChunks === 0) {
//         throw new Error('Aucun chunk n\'a pu être traité avec succès');
//       }

//       return {
//         chunksCount: successfulChunks,
//         success: true,
//         error: failedChunks > 0 ? 
//           `${failedChunks} chunks n'ont pas pu être traités` : undefined
//       };

//     } catch (error) {
//       console.error('❌ Erreur traitement document:', error);
//       return {
//         chunksCount: 0,
//         success: false,
//         error: error.message || 'Erreur inconnue'
//       };
//     }
//   }

//   // Vérifier les chunks d'un document
//   static async getDocumentChunks(docId) {
//     const { data, error } = await supabase
//       .from('document_chunks')
//       .select('*')
//       .eq('doc_id', docId)
//       .order('chunk_index', { ascending: true });

//     if (error) throw error;
//     return data || [];
//   }

//   // Supprimer tous les chunks d'un document
//   static async deleteDocumentChunks(docId) {
//     const { error } = await supabase
//       .from('document_chunks')
//       .delete()
//       .eq('doc_id', docId);

//     if (error) throw error;
//   }
// }

// services/documentProcessingService.js
import { supabase } from '@/lib/supabase'
import * as XLSX from 'xlsx'
import mammoth from 'mammoth'

// Import conditionnel pour pdfjs-dist (côté client seulement)
let pdfjsLib = null;

if (typeof window !== 'undefined') {
  // Importer côté client seulement
  import('pdfjs-dist').then((module) => {
    pdfjsLib = module;
  });
}

export class DocumentProcessingService {
  // ============== EXTRACTION DE TEXTE ==============
  
  // Extraire le texte d'un fichier PDF avec pdfjs-dist
  static async extractTextFromPDF(arrayBuffer) {
    if (!pdfjsLib && typeof window !== 'undefined') {
      const module = await import('pdfjs-dist');
      pdfjsLib = module;
    }

    if (!pdfjsLib) {
      throw new Error('PDF.js non disponible');
    }

    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    
    // Traiter les pages par lots pour les gros PDF
    const batchSize = 5;
    for (let i = 1; i <= pdf.numPages; i += batchSize) {
      const endPage = Math.min(i + batchSize - 1, pdf.numPages);
      const pagePromises = [];
      
      for (let j = i; j <= endPage; j++) {
        pagePromises.push(pdf.getPage(j).then(async (page) => {
          const textContent = await page.getTextContent();
          return textContent.items.map((item) => item.str).join(' ');
        }));
      }
      
      const pageTexts = await Promise.all(pagePromises);
      fullText += pageTexts.join('\n\n') + '\n\n';
      
      console.log(`📄 Pages ${i}-${endPage}/${pdf.numPages} extraites`);
    }
    
    return fullText;
  }

  // Extraire le texte d'un fichier Word avec mammoth
  static async extractTextFromWord(arrayBuffer) {
    try {
      const result = await mammoth.extractRawText({ 
        arrayBuffer: arrayBuffer 
      });
      return result.value || '';
    } catch (error) {
      console.error('Erreur extraction Word:', error);
      throw new Error('Impossible d\'extraire le texte du fichier Word');
    }
  }

  // Extraire le texte d'un fichier Excel
  static async extractTextFromExcel(arrayBuffer) {
    try {
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const sheetsText = workbook.SheetNames.map(name => {
        const worksheet = workbook.Sheets[name];
        const csv = XLSX.utils.sheet_to_csv(worksheet);
        return `Feuille: ${name}\n${csv}`;
      }).join('\n\n');
      return sheetsText;
    } catch (error) {
      console.error('Erreur extraction Excel:', error);
      throw new Error('Impossible d\'extraire le texte du fichier Excel');
    }
  }

  // Extraire le texte d'un fichier PowerPoint (PPTX)
  static async extractTextFromPowerPoint(arrayBuffer) {
    try {
      let JSZip;
      if (typeof window !== 'undefined') {
        const module = await import('jszip');
        JSZip = module.default || module;
      } else {
        throw new Error('JSZip n\'est disponible que côté client');
      }

      const zip = new JSZip();
      await zip.loadAsync(arrayBuffer);
      
      const slideFiles = Object.keys(zip.files)
        .filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'))
        .sort((a, b) => {
          const numA = parseInt(a.match(/slide(\d+)\.xml/)[1]);
          const numB = parseInt(b.match(/slide(\d+)\.xml/)[1]);
          return numA - numB;
        });

      if (slideFiles.length === 0) {
        throw new Error('Aucune diapositive trouvée dans le PowerPoint');
      }

      let fullText = '';
      let slideCount = 0;

      for (const slideFile of slideFiles) {
        slideCount++;
        const slideXml = await zip.files[slideFile].async('text');
        
        const textMatches = [];
        const textRegex = /<a:t[^>]*>([^<]+)<\/a:t>/g;
        let match;
        
        while ((match = textRegex.exec(slideXml)) !== null) {
          const text = match[1]
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/&apos;/g, "'")
            .trim();
          
          if (text) textMatches.push(text);
        }

        if (textMatches.length > 0) {
          fullText += `\n--- Diapositive ${slideCount} ---\n\n`;
          fullText += textMatches.join(' ') + '\n\n';
        }
      }

      return fullText.trim() || '[PowerPoint sans texte extractible]';
    } catch (error) {
      console.error('Erreur extraction PowerPoint:', error);
      return '[PowerPoint - Impossible d\'extraire le texte]';
    }
  }

  // Extraire le texte d'une image avec Tesseract.js (OCR)
  static async extractTextFromImage(arrayBuffer, fileType) {
    try {
      console.log('🖼️ Début extraction OCR de l\'image...');
      
      let Tesseract;
      if (typeof window !== 'undefined') {
        const module = await import('tesseract.js');
        Tesseract = module.default || module;
      } else {
        throw new Error('Tesseract.js non disponible');
      }

      const blob = new Blob([arrayBuffer], { type: fileType });
      const imageUrl = URL.createObjectURL(blob);
      
      const result = await Tesseract.recognize(imageUrl, 'fra+eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            console.log(`📊 Progression OCR: ${Math.round(m.progress * 100)}%`);
          }
        }
      });
      
      URL.revokeObjectURL(imageUrl);
      const extractedText = result.data.text;
      
      if (!extractedText.trim()) {
        return this.createImageDescription(fileType, arrayBuffer);
      }
      
      console.log(`✅ Texte extrait de l'image: ${extractedText.length} caractères`);
      return `[Image analysée par OCR. Confiance: ${Math.round(result.data.confidence)}%]\n\n${extractedText}`;
      
    } catch (error) {
      console.error('❌ Erreur OCR:', error);
      return this.createImageDescription(fileType, arrayBuffer);
    }
  }

  // Créer une description basique pour une image
  static createImageDescription(fileType, arrayBuffer) {
    const sizeInMB = (arrayBuffer.byteLength / (1024 * 1024)).toFixed(2);
    const imageType = fileType.split('/')[1].toUpperCase();
    
    return `[Image ${imageType} - ${sizeInMB} MB]\nCette image fait partie du support de cours.`;
  }

  // Extraire le texte d'une archive ZIP
  static async extractTextFromArchive(arrayBuffer) {
    try {
      console.log('📦 Extraction du contenu de l\'archive...');
      
      let JSZip;
      if (typeof window !== 'undefined') {
        const module = await import('jszip');
        JSZip = module.default || module;
      } else {
        throw new Error('JSZip non disponible');
      }

      const zip = new JSZip();
      await zip.loadAsync(arrayBuffer);
      
      let archiveContent = '[Archive contenant:]\n';
      const files = Object.keys(zip.files);
      
      archiveContent += `${files.length} fichiers\n`;
      
      // Lister seulement, ne pas extraire le contenu pour gagner du temps
      for (const filename of files.slice(0, 20)) { // Limiter à 20 fichiers
        const file = zip.files[filename];
        if (!file.dir) {
          archiveContent += `- ${filename}\n`;
        }
      }
      
      if (files.length > 20) {
        archiveContent += `... et ${files.length - 20} autres fichiers\n`;
      }
      
      return archiveContent;
      
    } catch (error) {
      console.error('❌ Erreur extraction archive:', error);
      return '[Archive - Contenu non extractible]';
    }
  }

  // Extraire le texte d'un fichier selon son type
  static async extractTextFromFile(file) {
    const arrayBuffer = await file.arrayBuffer();
    
    console.log('📄 Extraction texte pour type:', file.type);
    
    try {
      if (file.type === 'application/pdf') {
        return await this.extractTextFromPDF(arrayBuffer);
      } else if (file.type.includes('wordprocessingml') || file.type === 'application/msword') {
        return await this.extractTextFromWord(arrayBuffer);
      } else if (file.type.includes('spreadsheetml') || file.type === 'application/vnd.ms-excel') {
        return await this.extractTextFromExcel(arrayBuffer);
      } else if (file.type.includes('presentationml') || file.type === 'application/vnd.ms-powerpoint') {
        return await this.extractTextFromPowerPoint(arrayBuffer);
      } else if (file.type === 'text/plain') {
        const decoder = new TextDecoder('utf-8');
        return decoder.decode(arrayBuffer);
      } else if (file.type.startsWith('image/')) {
        console.log('🖼️ Fichier image détecté, OCR...');
        return await this.extractTextFromImage(arrayBuffer, file.type);
      } else if (file.type === 'application/zip' || file.name.endsWith('.zip')) {
        console.log('📦 Fichier archive détecté...');
        return await this.extractTextFromArchive(arrayBuffer);
      } else {
        return `[Fichier de type ${file.type || 'inconnu'} - ${file.name}]`;
      }
    } catch (error) {
      console.error('❌ Erreur extraction texte:', error);
      return `[Erreur extraction: ${error.message}]`;
    }
  }

  // ============== CHUNKING OPTIMISÉ ==============
  
  // Découper le texte en chunks avec overlap (optimisé pour grands documents)
  static chunkTextOptimized(text, chunkSize = 1500, overlap = 150) {
    console.log(`✂️ Découpage optimisé (${text.length} caractères)...`);
    
    const chunks = [];
    
    // Si le texte est court, un seul chunk
    if (text.length <= chunkSize) {
      chunks.push({ text, index: 0 });
      return chunks;
    }
    
    // Découpage par paragraphes pour préserver le contexte
    const paragraphs = text.split(/\n\s*\n/);
    let currentChunk = '';
    let chunkIndex = 0;
    
    for (const paragraph of paragraphs) {
      if (paragraph.trim().length === 0) continue;
      
      // Si le paragraphe est trop long, le découper en phrases
      if (paragraph.length > chunkSize) {
        const sentences = paragraph.split(/(?<=[.!?])\s+/);
        for (const sentence of sentences) {
          if (currentChunk.length + sentence.length > chunkSize && currentChunk.length > 0) {
            chunks.push({ text: currentChunk.trim(), index: chunkIndex++ });
            
            // Overlap: garder les derniers mots
            const words = currentChunk.split(' ');
            currentChunk = words.slice(-overlap).join(' ') + ' ';
          }
          currentChunk += sentence + ' ';
        }
      } else {
        // Paragraphe normal
        if (currentChunk.length + paragraph.length > chunkSize && currentChunk.length > 0) {
          chunks.push({ text: currentChunk.trim(), index: chunkIndex++ });
          
          const words = currentChunk.split(' ');
          currentChunk = words.slice(-overlap).join(' ') + ' ';
        }
        currentChunk += paragraph + '\n\n';
      }
    }
    
    // Dernier chunk
    if (currentChunk.length > 0) {
      chunks.push({ text: currentChunk.trim(), index: chunkIndex });
    }
    
    console.log(`✅ ${chunks.length} chunks créés (taille moyenne: ${Math.round(text.length / chunks.length)} caractères)`);
    return chunks;
  }

  // ============== EMBEDDINGS PAR LOTS ==============
  
  // Créer des embeddings par lots (optimisé)
  static async createBatchEmbeddings(texts) {
    try {
      if (!texts || texts.length === 0) return [];
      
      // Limiter la taille des textes
      const truncatedTexts = texts.map(t => 
        t.length > 8000 ? t.substring(0, 8000) : t
      );
      
      console.log(`🧠 Création embeddings par lot de ${truncatedTexts.length} textes`);
      
      const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY || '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'}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
          'X-Title': 'AI Tutor'
        },
        body: JSON.stringify({
          model: 'openai/text-embedding-3-large',
          input: truncatedTexts
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur API: ${response.status}`);
      }

      const data = await response.json();
      return data.data.map(d => d.embedding);
      
    } catch (error) {
      console.error('❌ Erreur batch embeddings:', error);
      return texts.map(() => null);
    }
  }

  // ============== TRAITEMENT PRINCIPAL OPTIMISÉ ==============
  
  // Traiter un document complet (version optimisée)
  static async processDocument(file, docId, coursId) {
    try {
      console.log('🚀 Début traitement optimisé:', file.name);
      
      // 1. Mise à jour statut "processing"
      await supabase
        .from('documents')
        .update({ status: 'processing', progress: 10 })
        .eq('id', docId);
      
      // 2. Extraire le texte
      console.log('📄 Extraction du texte...');
      const textContent = await this.extractTextFromFile(file);
      
      if (!textContent.trim()) {
        throw new Error('Aucun texte extrait');
      }
      
      await supabase
        .from('documents')
        .update({ progress: 30 })
        .eq('id', docId);
      
      console.log('✅ Texte extrait:', textContent.length, 'caractères');
      
      // 3. Découper en chunks optimisés
      console.log('✂️ Découpage en chunks...');
      const chunks = this.chunkTextOptimized(textContent, 1500, 150);
      
      if (chunks.length === 0) {
        throw new Error('Aucun chunk créé');
      }
      
      await supabase
        .from('documents')
        .update({ progress: 40 })
        .eq('id', docId);
      
      console.log(`✅ ${chunks.length} chunks créés`);
      
      // 4. Traiter les chunks par lots de 10 pour les embeddings
      const batchSize = 10;
      let successfulChunks = 0;
      
      for (let i = 0; i < chunks.length; i += batchSize) {
        const batch = chunks.slice(i, i + batchSize);
        const batchTexts = batch.map(c => c.text);
        
        console.log(`🔄 Traitement lot ${Math.floor(i/batchSize) + 1}/${Math.ceil(chunks.length/batchSize)}...`);
        
        // Créer les embeddings pour le lot
        const embeddings = await this.createBatchEmbeddings(batchTexts);
        
        // Préparer les chunks pour insertion
        const chunksToInsert = batch.map((chunk, idx) => ({
          doc_id: docId,
          cours_id: coursId,
          content_chunk: chunk.text,
          embedding_vector: embeddings[idx],
          chunk_index: chunk.index
        })).filter(c => c.embedding_vector !== null);
        
        // Insérer le lot
        if (chunksToInsert.length > 0) {
          const { error } = await supabase
            .from('document_chunks')
            .insert(chunksToInsert);
            
          if (!error) {
            successfulChunks += chunksToInsert.length;
          }
        }
        
        // Mise à jour de la progression
        const progress = 40 + Math.round((i + batch.length) / chunks.length * 50);
        await supabase
          .from('documents')
          .update({ 
            progress,
            chunks_count: successfulChunks
          })
          .eq('id', docId);
        
        // Petite pause entre les lots
        if (i + batchSize < chunks.length) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
      
      // 5. Finalisation
      await supabase
        .from('documents')
        .update({ 
          status: 'completed',
          progress: 100,
          chunks_count: successfulChunks
        })
        .eq('id', docId);
      
      console.log(`✅ Traitement terminé: ${successfulChunks}/${chunks.length} chunks`);
      
      return {
        chunksCount: successfulChunks,
        success: true
      };
      
    } catch (error) {
      console.error('❌ Erreur traitement document:', error);
      
      await supabase
        .from('documents')
        .update({ 
          status: 'error',
          error_message: error.message 
        })
        .eq('id', docId);
      
      return {
        chunksCount: 0,
        success: false,
        error: error.message
      };
    }
  }

  // ============== TRAITEMENT EN ARRIÈRE-PLAN ==============
  
  // Lancer le traitement en arrière-plan
  static async processInBackground(file, docId, coursId) {
    // Ne pas attendre, lancer en arrière-plan
    this.processDocument(file, docId, coursId).catch(error => {
      console.error('Erreur traitement background:', error);
    });
    
    return { success: true, processing: true };
  }

  // ============== UTILITAIRES ==============
  
  // Vérifier les chunks d'un document
  static async getDocumentChunks(docId) {
    const { data, error } = await supabase
      .from('document_chunks')
      .select('*')
      .eq('doc_id', docId)
      .order('chunk_index', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  // Supprimer tous les chunks d'un document
  static async deleteDocumentChunks(docId) {
    const { error } = await supabase
      .from('document_chunks')
      .delete()
      .eq('doc_id', docId);

    if (error) throw error;
  }
  
  // Obtenir le statut d'un document
  static async getDocumentStatus(docId) {
    const { data, error } = await supabase
      .from('documents')
      .select('status, progress, chunks_count, error_message')
      .eq('id', docId)
      .single();
      
    if (error) return null;
    return data;
  }
}

// ============== SERVICE D'UPLOAD RAPIDE ==============
export class DocumentUploadService {
  // Upload rapide et lancement du traitement en arrière-plan
  static async uploadAndProcess(file, coursId) {
    try {
      console.log('📤 Upload rapide:', file.name);
      
      // 1. Upload vers Storage
      const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = `cours/${coursId}/${fileName}`;
      
      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, file);
        
      if (uploadError) throw uploadError;
      
      // 2. URL publique
      const { data: { publicUrl } } = supabase.storage
        .from('documents')
        .getPublicUrl(filePath);
      
      // 3. Créer l'entrée dans la base
      const { data: docData, error: docError } = await supabase
        .from('documents')
        .insert({
          cours_id: coursId,
          file_name: file.name,
          file_type: file.type,
          file_path: filePath,
          file_url: publicUrl,
          size: file.size,
          status: 'pending',
          progress: 0,
          chunks_count: 0
        })
        .select()
        .single();
        
      if (docError) throw docError;
      
      // 4. Lancer le traitement en arrière-plan (ne pas attendre)
      DocumentProcessingService.processInBackground(file, docData.id, coursId);
      
      // 5. Retourner immédiatement
      return {
        success: true,
        document: docData,
        message: 'Document uploadé. Traitement en cours...'
      };
      
    } catch (error) {
      console.error('❌ Erreur upload:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}