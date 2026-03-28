"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Volume2, Wand2, Sparkles, Type, X, FileText, Download, Copy, Settings, ChevronLeft, Plus, History, User, Save, LogOut, Cloud, CloudOff, Trash2, Edit, MessageSquare, Menu, HelpCircle, Crown, Info } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Sidebar from "@/components/Sidebar"
import Auth from "@/components/Auth"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { supabase, Document } from "@/lib/supabase"
import { getCurrentUser, signOut, onAuthStateChange } from "@/lib/auth"
import { useTheme } from "@/contexts/ThemeContext"

export default function Home() {
  const { theme } = useTheme()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [documents, setDocuments] = useState<Document[]>([])
  const [text, setText] = useState("")
  const [isReading, setIsReading] = useState(false)
  const [readingSpeed, setReadingSpeed] = useState([1])
  const [isCorrecting, setIsCorrecting] = useState(false)
  const [isSimplifying, setIsSimplifying] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingText, setStreamingText] = useState('')
  const [documentTitle, setDocumentTitle] = useState('Nouveau document')
  
  // Single Source of Truth - État du document actuel
  const [currentDocId, setCurrentDocId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'saving' | 'saved' | null>(null)
  
  const [userPlan, setUserPlan] = useState<'free' | 'monthly' | 'annual'>('free')
  const [dailyTokens, setDailyTokens] = useState(7)
  const [maxTokens] = useState(7)
  const [showLimitModal, setShowLimitModal] = useState(false)
  const [useLexend, setUseLexend] = useState(true)
  const [wordCount, setWordCount] = useState(0)
  const [isReadingMode, setIsReadingMode] = useState(false)
  const [correctedText, setCorrectedText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [showCorrection, setShowCorrection] = useState(false)
  const [showSimplifications, setShowSimplifications] = useState(false)
  const [simplifications, setSimplifications] = useState<string[]>([])
  const [hoveredDoc, setHoveredDoc] = useState<string | null>(null)
  const [showNavMenu, setShowNavMenu] = useState(false)
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const titleGenerationRef = useRef<NodeJS.Timeout | null>(null)

  return (
    <div className={`min-h-screen bg-background text-foreground ${useLexend ? 'font-lexend' : ''}`}>
      {/* Header flottant */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 bg-card border-b px-8 py-4 flex justify-between items-center"
      >
        {/* Menu et logo */}
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-primary">DyslexiaWrite</h1>
          <ThemeToggle />
        </div>
      </motion.header>
      
      <div className="container mx-auto px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">Test du thème</h1>
          <p className="text-xl text-muted-foreground">Thème actuel : {theme}</p>
          <p className="text-sm text-muted-foreground mt-4">Si vous voyez cette page, le thème fonctionne !</p>
        </motion.div>
      </div>
    </div>
  )
}
