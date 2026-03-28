import { NextRequest } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { text, mode } = await request.json()

    if (!text) {
      return new Response('Text is required', { status: 400 })
    }

    // System prompts selon le mode
    const systemPrompts = {
      correct: `Tu es le moteur de correction de DyslexiaWrite.com. Ta mission est de corriger uniquement les erreurs d'orthographe et de grammaire liées à la dyslexie.

RÈGLES :
- Corrige les inversions de lettres (ex: p/b, d/q)
- Corrige les confusions phonétiques (f/v, ch/j)
- Respecte le ton original de l'utilisateur
- Ne change pas le vocabulaire simple en mots complexes
- Ne fais aucune introduction, retourne uniquement le texte corrigé
- Conserve la structure et la mise en forme originales`,
        
      simplify: `Tu es le moteur de simplification de DyslexiaWrite.com. Ta mission est de réécrire le texte en langage FALC (Facile À Lire et à Comprendre).

RÈGLES :
- Une seule idée par phrase
- Sujet + Verbe + Complément
- Vocabulaire simple et concret
- Supprime les adverbes inutiles
- Ne fais aucune introduction, retourne uniquement le texte simplifié
- Conserve les retours à la ligne originaux`
    }

    const systemPrompt = systemPrompts[mode as keyof typeof systemPrompts] || systemPrompts.correct

    // Créer le streaming response
    const stream = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.0,
      top_p: 1.0,
      max_tokens: Math.ceil(text.length * 1.5),
      stream: true,
    })

    // Convertir le stream en ReadableStream
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || ''
            if (content) {
              controller.enqueue(new TextEncoder().encode(content))
            }
          }
        } catch (error) {
          console.error('Streaming error:', error)
          controller.error(error)
        } finally {
          controller.close()
        }
      },
    })

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })

  } catch (error) {
    console.error('AI API Error:', error)
    
    // Gérer les erreurs spécifiques de Groq
    if (error instanceof Error) {
      if (error.message.includes('invalid') || error.message.includes('parse')) {
        return new Response(JSON.stringify({ 
          error: "Le texte n'est pas approprié ou contient des caractères non valides. Veuillez réessayer avec un texte plus simple." 
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      if (error.message.includes('rate') || error.message.includes('limit')) {
        return new Response(JSON.stringify({ 
          error: "Trop de requêtes. Veuillez attendre quelques instants avant de réessayer." 
        }), { 
          status: 429,
          headers: { 'Content-Type': 'application/json' }
        })
      }
    }
    
    return new Response(JSON.stringify({ 
      error: "Le service d'IA est temporairement indisponible. Veuillez réessayer plus tard." 
    }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
