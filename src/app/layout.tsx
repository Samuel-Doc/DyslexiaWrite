import type { Metadata } from "next"
import { Inter, Lexend } from "next/font/google"
import "./globals.css"
import { ToastProvider } from "@/contexts/ToastContext"
import { ThemeProvider } from "@/contexts/ThemeContext"

const inter = Inter({ subsets: ["latin"] })
const lexend = Lexend({ 
  subsets: ["latin"],
  variable: "--font-lexend"
})

export const metadata: Metadata = {
  title: "DyslexiaWrite - Correcteur orthographe pour personnes dyslexiques",
  description: "Outil d'assistance à l'écriture spécialisé pour la dyslexie. Correction intelligente, lecture audio et simplification de texte.",
  keywords: "correcteur orthographe dyslexie, aide écriture dyslexie, outil dyslexie",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${lexend.variable}`}>
      <body className={inter.className}>
        <ThemeProvider>
          <ToastProvider>
            <div className="min-h-screen bg-background text-foreground">
              {children}
            </div>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
