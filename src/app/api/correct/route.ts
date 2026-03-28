import { NextRequest, NextResponse } from 'next/server'
import { callGroqAPI, GroqMessage } from '@/lib/groq'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    // System prompt for dyslexia correction
    const messages: GroqMessage[] = [
      {
        role: 'system',
        content: "Tu es un expert en remédiation cognitive. Ta tâche est de corriger les erreurs d'orthographe et de grammaire issues de la dyslexie (inversions, confusions de sons) sans jamais changer le style de l'auteur. Rends le texte fluide et professionnel."
      },
      {
        role: 'user',
        content: `Corrige ce texte : ${text}`
      }
    ]

    const correctedText = await callGroqAPI(messages)
    
    return NextResponse.json({ correctedText })
  } catch (error) {
    console.error('Error in /api/correct:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
