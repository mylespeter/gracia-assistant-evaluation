// // components/TypingEffect.jsx
// 'use client'

// import { useState, useEffect, useRef } from 'react'

// export default function TypingEffect({ 
//   text, 
//   speed = 30, 
//   onComplete,
//   className = '',
//   enabled = true 
// }) {
//   const [displayedText, setDisplayedText] = useState('')
//   const [isComplete, setIsComplete] = useState(false)
//   const indexRef = useRef(0)
//   const timeoutRef = useRef(null)

//   useEffect(() => {
//     if (!enabled) {
//       setDisplayedText(text)
//       setIsComplete(true)
//       onComplete?.()
//       return
//     }

//     // Reset quand le texte change
//     setDisplayedText('')
//     setIsComplete(false)
//     indexRef.current = 0

//     const typeNextCharacter = () => {
//       if (indexRef.current < text.length) {
//         setDisplayedText(text.substring(0, indexRef.current + 1))
//         indexRef.current++
        
//         // Ajuster la vitesse selon le caractère
//         let delay = speed
//         const currentChar = text[indexRef.current - 1]
        
//         // Pause plus longue après la ponctuation
//         if (currentChar === '.' || currentChar === '!' || currentChar === '?') {
//           delay = speed * 3
//         } else if (currentChar === ',' || currentChar === ';') {
//           delay = speed * 2
//         } else if (currentChar === '\n') {
//           delay = speed * 2
//         }
        
//         timeoutRef.current = setTimeout(typeNextCharacter, delay)
//       } else {
//         setIsComplete(true)
//         onComplete?.()
//       }
//     }

//     timeoutRef.current = setTimeout(typeNextCharacter, speed)

//     return () => {
//       if (timeoutRef.current) {
//         clearTimeout(timeoutRef.current)
//       }
//     }
//   }, [text, speed, enabled, onComplete])

//   return (
//     <span className={className}>
//       {displayedText}
//       {!isComplete && enabled && (
//         <span className="inline-block w-0.5 h-4 bg-current ml-0.5 animate-pulse" />
//       )}
//     </span>
//   )
// }
// components/TypingEffect.jsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export default function TypingEffect({ 
  text, 
  speed = 25, 
  onComplete,
  className = '',
  enabled = true,
  showCursor = true
}) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const indexRef = useRef(0)
  const timeoutRef = useRef(null)
  const textRef = useRef(text)

  // Mémoriser onComplete pour éviter les re-rendus inutiles
  const memoizedOnComplete = useCallback(() => {
    if (onComplete) {
      onComplete()
    }
  }, [onComplete])

  useEffect(() => {
    // Si le texte change complètement, réinitialiser
    if (textRef.current !== text) {
      textRef.current = text
      setDisplayedText('')
      setIsComplete(false)
      indexRef.current = 0
      setIsTyping(false)
      
      // Nettoyer le timeout existant
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }

    // Si désactivé ou déjà complet, ne pas typer
    if (!enabled || isComplete) {
      return
    }

    // Si on n'est pas encore en train de typer, démarrer
    if (!isTyping && text) {
      setIsTyping(true)
      
      const typeNextCharacter = () => {
        if (indexRef.current < text.length) {
          // Ajouter le prochain caractère
          const nextChar = text[indexRef.current]
          setDisplayedText(prev => prev + nextChar)
          indexRef.current++
          
          // Calculer le délai pour le prochain caractère
          let delay = speed
          
          // Pauses naturelles selon la ponctuation
          if (nextChar === '.' || nextChar === '!' || nextChar === '?') {
            delay = speed * 4 // Pause longue fin de phrase
          } else if (nextChar === ',' || nextChar === ';') {
            delay = speed * 3 // Pause moyenne virgule
          } else if (nextChar === '\n') {
            delay = speed * 3 // Pause saut de ligne
          } else if (nextChar === ' ') {
            delay = speed * 1.2 // Légère pause après espace
          }
          
          // Variation aléatoire pour plus de naturel
          delay += Math.random() * 10 - 5
          
          timeoutRef.current = setTimeout(typeNextCharacter, Math.max(10, delay))
        } else {
          // Typage terminé
          setIsTyping(false)
          setIsComplete(true)
          memoizedOnComplete()
        }
      }
      
      // Petit délai avant de commencer pour un effet plus naturel
      timeoutRef.current = setTimeout(typeNextCharacter, 100)
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [text, speed, enabled, isComplete, isTyping, memoizedOnComplete])

  // Si désactivé, afficher tout le texte directement
  if (!enabled) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className}>
      {displayedText}
      {showCursor && !isComplete && (
        <span className="typing-cursor inline-block w-0.5 h-4 bg-current ml-0.5 animate-pulse" />
      )}
    </span>
  )
}