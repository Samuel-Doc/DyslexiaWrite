import { NextRequest, NextResponse } from 'next/server'
import { callGroqAPI, GroqMessage } from '@/lib/groq'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text || typeof text !== 'string' || text.trim().length < 3) {
      return NextResponse.json({ error: 'Un texte valide est requis (minimum 3 caractères)' }, { status: 400 })
    }

    // System prompts pour différentes approches de simplification
    const simplificationPrompts = [
      {
        role: 'system' as const,
        content: "Tu es un expert en simplification de texte. Simplifie le texte donné en utilisant un langage facile à lire et à comprendre (FALC). Utilise des phrases courtes (max 15 mots), des mots simples et explique les concepts complexes. Le texte doit rester compréhensible et conserver le sens original. Ne réponds qu'avec le texte simplifié, rien d'autre."
      },
      {
        role: 'system' as const,
        content: "Simplifie ce texte en découpant les phrases longues en phrases courtes. Utilise un vocabulaire simple et accessible. Évite les mots complexes et les tournures de phrases compliquées. Réponds uniquement avec le texte simplifié."
      },
      {
        role: 'system' as const,
        content: "Simplifie ce texte pour un public avec des difficultés de lecture. Utilise des mots courants du quotidien, des phrases très simples et des connecteurs logiques simples (et, car, mais, donc). Réponds seulement avec la version simplifiée."
      },
      {
        role: 'system' as const,
        content: "Simplifie ce texte en utilisant un style très direct et conversationnel. Imagine que tu expliques ce concept à un enfant de 10 ans. Utilise des exemples simples si nécessaire. Réponds uniquement avec le texte simplifié."
      }
    ]

    // Generate 4 different simplifications
    const simplifications = await Promise.all(
      simplificationPrompts.map(async (systemPrompt, index) => {
        const messages: GroqMessage[] = [
          systemPrompt,
          {
            role: 'user',
            content: `Texte à simplifier : "${text}"`
          }
        ]
        
        try {
          const result = await callGroqAPI(messages)
          
          // Validation du résultat
          if (!result || result.trim().length < 5) {
            throw new Error('Réponse trop courte')
          }
          
          // Nettoyage du résultat
          const cleaned = result
            .replace(/^["'`]|["'`]$/g, '') // Enlever les guillemets
            .replace(/\n+/g, ' ') // Remplacer les sauts de ligne
            .replace(/\s+/g, ' ') // Nettoyer les espaces multiples
            .trim()
          
          return cleaned
        } catch (error) {
          console.error(`Error in simplification ${index + 1}:`, error)
          
          // Fallback intelligent basé sur le texte original
          const fallbackSimplification = text
            .replace(/\b(important|crucial|essentiel|fondamental)\b/gi, 'très important')
            .replace(/\b(compliqué|complexe|difficile|ardu)\b/gi, 'difficile')
            .replace(/\b(cependant|néanmoins|toutefois|pourtant)\b/gi, 'mais')
            .replace(/\b(par conséquent|en conséquence|donc|ainsi)\b/gi, 'donc')
            .replace(/\b(en outre|de plus|également)\b/gi, 'et aussi')
            .replace(/([.!?])\s*[A-Z]/g, '$1\n') // Séparer les phrases longues
            .split('\n')
            .map(sentence => sentence.trim())
            .filter(sentence => sentence.length > 0)
            .slice(0, 3) // Limiter à 3 phrases
            .join('. ')
            + (text.endsWith('.') ? '' : '.')
          
          return fallbackSimplification || text.substring(0, 100) + '...'
        }
      })
    )
    
    // Filtrer les doublons et les résultats vides
    const uniqueSimplifications = Array.from(new Set(simplifications))
      .filter(s => s && s.trim().length > 5)
      .slice(0, 4)
    
    if (uniqueSimplifications.length === 0) {
      throw new Error('Aucune simplification valide générée')
    }
    
    return NextResponse.json({ simplifications: uniqueSimplifications })
    
  } catch (error) {
    console.error('Error in /api/simplify:', error)
    
    // Gérer les erreurs spécifiques
    if (error instanceof Error) {
      if (error.message.includes('GROQ_API_KEY')) {
        return NextResponse.json({ 
          error: "Le service de simplification n'est pas configuré correctement." 
        }, { status: 500 })
      }
      
      if (error.message.includes('rate') || error.message.includes('limit')) {
        return NextResponse.json({ 
          error: "Trop de requêtes. Veuillez attendre quelques instants avant de réessayer." 
        }, { status: 429 })
      }
      
      if (error.message.includes('invalid') || error.message.includes('parse')) {
        return NextResponse.json({ 
          error: "Le texte n'est pas approprié pour la simplification. Veuillez réessayer avec un texte plus simple." 
        }, { status: 400 })
      }
    }
    
    return NextResponse.json({ 
      error: "Le service de simplification est temporairement indisponible. Veuillez réessayer plus tard." 
    }, { status: 500 })
  }
}
