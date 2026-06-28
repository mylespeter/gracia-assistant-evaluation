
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