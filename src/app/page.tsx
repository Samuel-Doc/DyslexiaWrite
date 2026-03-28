"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Volume2, Wand2, Sparkles, Type, X, FileText, Download, Copy, Settings, ChevronLeft, Plus, History, User, Save, LogOut, Cloud, CloudOff, Trash2, Edit, MessageSquare, Menu, HelpCircle, Crown, Info } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Sidebar from "@/components/Sidebar"
import Auth from "@/components/Auth"
import { supabase, Document } from "@/lib/supabase"
import { getCurrentUser, signOut, onAuthStateChange } from "@/lib/auth"

export default function Home() {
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
  const [dailyTokens, setDailyTokens] = useState(() => {
    // Récupérer les jetons depuis localStorage au chargement
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dyslexiawrite_tokens')
      if (saved) {
        const data = JSON.parse(saved)
        const today = new Date().toDateString()
        if (data.date === today) {
          return data.tokens
        }
      }
    }
    return 7 // Valeur par défaut
  })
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

  // Fonction pour sauvegarder les jetons dans localStorage
  const saveTokensToLocalStorage = (tokens: number) => {
    if (typeof window !== 'undefined') {
      const data = {
        tokens: tokens,
        date: new Date().toDateString(),
        timestamp: Date.now()
      }
      localStorage.setItem('dyslexiawrite_tokens', JSON.stringify(data))
    }
  }

  useEffect(() => {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0)
    setWordCount(words.length)
  }, [text])

  // Vérifier l'état de l'authentification au chargement
  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      setLoading(false)
    }
    
    checkUser()
    
    // Écouter les changements d'état d'authentification
    const { data: { subscription } } = onAuthStateChange((user) => {
      setUser(user)
    })
    
    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    const { error } = await signOut()
    if (error) {
      console.error('Error signing out:', error)
    }
  }

  // Fonction pour récupérer les documents de l'utilisateur
  const fetchDocuments = useCallback(async () => {
    if (!user) {
      console.log('❌ No user provided to fetchDocuments')
      return
    }
    
    console.log('🔍 Fetching documents for user:', user.id)
    
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
      
      if (error) {
        console.error('❌ Supabase error in fetchDocuments:', error)
        throw error
      }
      
      console.log('📄 Documents fetched:', data?.length || 0, 'documents')
      console.log('📄 Document data:', data)
      
      setDocuments(data || [])
    } catch (error) {
      console.error('❌ Error fetching documents:', error)
    }
  }, [user])

  // Fonction pour récupérer le profil utilisateur
  const fetchUserProfile = useCallback(async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user profile:', error)
        return
      }
      
      if (data) {
        // Définir le plan de l'utilisateur
        if (data.is_pro) {
          setUserPlan(data.plan || 'monthly')
          const tokensForToday = data.plan === 'annual' ? 999999 : 50
          setDailyTokens(tokensForToday)
          saveTokensToLocalStorage(tokensForToday)
        } else {
          setUserPlan('free')
          // Calculer les jetons restants depuis la base de données
          const today = new Date().toDateString()
          const lastReset = data.last_reset_date ? new Date(data.last_reset_date).toDateString() : null
          
          if (lastReset !== today) {
            // Nouveau jour : réinitialiser à 7
            setDailyTokens(7)
            saveTokensToLocalStorage(7)
            
            // Mettre à jour la base de données
            await supabase
              .from('profiles')
              .update({
                daily_usage: 0,
                last_reset_date: new Date().toISOString()
              })
              .eq('user_id', user.id)
          } else {
            // Même jour : calculer depuis l'utilisation
            const currentUsage = data.daily_usage || 0
            const remaining = Math.max(0, 7 - currentUsage)
            setDailyTokens(remaining)
            saveTokensToLocalStorage(remaining)
          }
        }
      } else {
        // Aucun profil trouvé, créer un profil par défaut
        await supabase
          .from('profiles')
          .insert({
            user_id: user.id,
            is_pro: false,
            plan: 'free',
            daily_usage: 0,
            last_reset_date: new Date().toISOString()
          })
        
        setUserPlan('free')
        setDailyTokens(7)
        saveTokensToLocalStorage(7)
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
    }
  }, [user])

  // Charger le profil utilisateur quand il se connecte
  useEffect(() => {
    if (user) {
      fetchUserProfile()
      fetchDocuments()
    }
  }, [user, fetchUserProfile, fetchDocuments])

  // Recharger les jetons toutes les 30 secondes pour éviter les désynchronisations
  useEffect(() => {
    if (!user) return

    const interval = setInterval(() => {
      fetchUserProfile()
    }, 30000) // 30 secondes

    return () => clearInterval(interval)
  }, [user, fetchUserProfile])

  // Synchroniser dailyTokens avec localStorage
  useEffect(() => {
    saveTokensToLocalStorage(dailyTokens)
  }, [dailyTokens])

  // Fermer le menu de navigation quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showNavMenu) {
        setShowNavMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showNavMenu])

  // Fonction pour créer un nouveau document
  const createNewDocument = async () => {
    if (!user) return
    
    // Vérifier si le document actuel a du contenu
    if (!text.trim() && !currentDocId) {
      console.log('❌ Cannot create new document: current document is empty and not saved')
      return
    }
    
    if (!text.trim() && currentDocId) {
      console.log('❌ Cannot create new document: current document is empty')
      return
    }
    
    try {
      // Sauvegarder le document actuel seulement s'il a du contenu
      if (currentDocId && text.trim().length > 0) {
        console.log('💾 Saving current document before creating new one')
        await saveDocument(documentTitle, text)
      }
      
      // Créer un nouveau document brouillon
      const { data, error } = await supabase
        .from('documents')
        .insert({
          title: 'Nouveau document',
          content: '',
          user_id: user.id
        })
        .select()
        .single()
      
      if (error) {
        console.error('Supabase error:', error)
        throw error
      }
      
      // Charger le nouveau document
      if (data) {
        console.log('✅ New document created:', data.id)
        loadDocument(data)
        await fetchDocuments() // Rafraîchir la liste
      }
    } catch (error) {
      console.error('Error creating document:', error)
      // Toujours créer un document local temporaire en cas d'erreur
      console.log('🔄 Creating local document as fallback')
      setText('')
      setDocumentTitle('Nouveau document')
      setCurrentDocId(null)
      setError(null)
      setSaveStatus(null)
      setCorrectedText('')
      setShowCorrection(false)
      setShowSimplifications(false)
      setSimplifications([])
    }
  }

  // Fonction pour charger un document
  const loadDocument = (document: Document) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    
    // Réinitialiser complètement l'état
    setText('')
    setDocumentTitle('')
    setCorrectedText('')
    setShowCorrection(false)
    setShowSimplifications(false)
    setSimplifications([])
    setError(null)
    setSaveStatus(null)
    setIsReading(false)
    setIsStreaming(false)
    setStreamingText('')
    
    // Charger le nouveau document
    setTimeout(() => {
      setText(document.content || '')
      setDocumentTitle(document.title || 'Nouveau document')
      setCurrentDocId(document.id)
    }, 100)
  }

  // Fonction pour supprimer un document
  const deleteDocument = async (documentId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) return
    
    try {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', documentId)
      
      if (error) throw error
      
      // Si c'était le document actuel, créer un nouveau
      if (currentDocId === documentId) {
        await createNewDocument()
      }
      
      await fetchDocuments() // Rafraîchir la liste
    } catch (error) {
      console.error('Error deleting document:', error)
      setError('Erreur lors de la suppression')
    }
  }

  // Fonction pour générer un titre avec l'IA
  const generateTitle = async (content: string): Promise<string> => {
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text: `Génère un titre très court (3-4 mots maximum) pour ce texte: ${content.substring(0, 200)}...`, 
          mode: 'correct' 
        })
      })
      
      if (!response.ok) return 'Nouveau document'
      
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      
      if (!reader) return 'Nouveau document'
      
      let title = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        title += decoder.decode(value, { stream: true })
      }
      
      return title.trim().substring(0, 50) || 'Nouveau document'
    } catch {
      return 'Nouveau document'
    }
  }

  // Génération automatique de titre après 10 mots
  useEffect(() => {
    if (titleGenerationRef.current) {
      clearTimeout(titleGenerationRef.current)
    }
    
    if (documentTitle === 'Nouveau document' && wordCount > 10 && !isStreaming) {
      titleGenerationRef.current = setTimeout(async () => {
        const newTitle = await generateTitle(text)
        if (newTitle !== 'Nouveau document') {
          setDocumentTitle(newTitle)
          // Mettre à jour le document dans la base de données
          if (currentDocId) {
            await supabase
              .from('documents')
              .update({ title: newTitle })
              .eq('id', currentDocId)
          }
          await fetchDocuments() // Rafraîchir la sidebar
        }
      }, 2000)
    }
    
    return () => {
      if (titleGenerationRef.current) {
        clearTimeout(titleGenerationRef.current)
      }
    }
  }, [text, wordCount, documentTitle, currentDocId, isStreaming])

  // Fonction d'Upsert (Single Source of Truth)
  const saveDocument = useCallback(async (title: string, content: string) => {
    if (!user || !content.trim()) {
      console.log('❌ Save blocked: no user or empty content')
      return
    }
    
    setIsSaving(true)
    setSaveStatus('saving')
    
    try {
      console.log('💾 Upsert document:', { currentDocId, titleLength: title.length, contentLength: content.length, userId: user.id })
      
      // Logique d'Upsert avec Single Source of Truth
      const { data, error } = await supabase
        .from('documents')
        .upsert({ 
          id: currentDocId || undefined, // undefined pour insertion, ID pour update
          content: content,
          title: title,
          user_id: user.id,
          updated_at: new Date().toISOString()
        }, { onConflict: 'id' })
        .select()
        .single()
      
      if (error) {
        console.error('❌ Upsert error:', error)
        throw error
      }
      
      console.log('✅ Upsert success:', data)
      
      // Si c'est une insertion, mettre à jour currentDocId
      if (!currentDocId && data?.id) {
        console.log('✅ New document created, setting currentDocId:', data.id)
        setCurrentDocId(data.id)
        await fetchDocuments() // Rafraîchir la sidebar
      } else if (data?.id) {
        console.log('✅ Document updated:', data.id)
      }
      
      setSaveStatus('saved')
      setTimeout(() => setSaveStatus(null), 2000)
      
    } catch (error) {
      console.error('❌ Save error:', error)
      setSaveStatus(null)
    } finally {
      setIsSaving(false)
    }
  }, [user, currentDocId, fetchDocuments])

  // Système de Debounce - 1.5 secondes
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    
    // Ne sauvegarder que si le contenu n'est pas vide
    if (text.trim()) {
      saveTimeoutRef.current = setTimeout(() => {
        saveDocument(documentTitle, text)
      }, 1500)
    }
    
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [text, documentTitle, saveDocument])

  // Créer un nouveau document dès le premier caractère tapé (si pas de currentDocId)
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    setText(newText)
    
    // Si c'est le premier caractère et qu'on n'a pas de currentDocId
    if (!currentDocId && newText.trim().length === 1 && !isStreaming) {
      console.log('🆕 First character detected, creating document')
      // Le debounce s'occupera de créer le document via saveDocument
    }
  }

  const startReading = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'fr-FR'
      utterance.rate = readingSpeed[0]
      
      utterance.onend = () => {
        setIsReading(false)
      }
      
      speechRef.current = utterance
      window.speechSynthesis.speak(utterance)
      setIsReading(true)
    }
  }

  const stopReading = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsReading(false)
    }
  }

  const correctText = async () => {
    if (!text.trim()) return
    
    // Vérifier les jetons restants
    if (dailyTokens <= 0) {
      setShowLimitModal(true)
      return
    }
    
    setIsCorrecting(true)
    setError(null)
    
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode: 'correct' })
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Erreur de correction')
      }
      
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      
      if (!reader) throw new Error('Impossible de lire la réponse')
      
      let correctedText = ''
      setIsStreaming(true)
      setStreamingText('')
      
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        correctedText += decoder.decode(value, { stream: true })
        setStreamingText(correctedText)
      }
      
      setText(correctedText)
      setStreamingText('')
      
      // Mettre à jour les jetons
      const newTokenCount = Math.max(0, dailyTokens - 1)
      setDailyTokens(newTokenCount)
      saveTokensToLocalStorage(newTokenCount)
      
      // Recharger le profil pour synchroniser les jetons
      setTimeout(() => {
        fetchUserProfile()
      }, 1000)
      
      // Récupérer les données actuelles du profil avant de mettre à jour
      const { data: profileData } = await supabase
        .from('profiles')
        .select('daily_usage')
        .eq('user_id', user.id)
        .single()
      
      // Mettre à jour la base de données
      await supabase
        .from('profiles')
        .update({
          daily_usage: (profileData?.daily_usage || 0) + 1
        })
        .eq('user_id', user.id)
        
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la correction')
    } finally {
      setIsCorrecting(false)
      setIsStreaming(false)
    }
  }

  const simplifyText = async () => {
    if (!text.trim()) return
    
    // Vérifier les jetons restants
    if (dailyTokens <= 0) {
      setShowLimitModal(true)
      return
    }
    
    setIsSimplifying(true)
    setError(null)
    
    try {
      const response = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Erreur de simplification')
      }
      
      const data = await response.json()
      
      if (data.simplifications && Array.isArray(data.simplifications)) {
        // Stocker les simplifications pour l'affichage
        setSimplifications(data.simplifications)
        setShowSimplifications(true)
        
        // Appliquer automatiquement la première simplification
        setText(data.simplifications[0])
        
        // Mettre à jour les jetons
        const newTokenCount = Math.max(0, dailyTokens - 1)
        setDailyTokens(newTokenCount)
        saveTokensToLocalStorage(newTokenCount)
        
        // Recharger le profil pour synchroniser les jetons
        setTimeout(() => {
          fetchUserProfile()
        }, 1000)
        
        // Récupérer les données actuelles du profil avant de mettre à jour
        const { data: profileData } = await supabase
          .from('profiles')
          .select('daily_usage')
          .eq('user_id', user.id)
          .single()
        
        // Mettre à jour la base de données
        await supabase
          .from('profiles')
          .update({
            daily_usage: (profileData?.daily_usage || 0) + 1
          })
          .eq('user_id', user.id)
      } else {
        throw new Error('Réponse invalide du serveur')
      }
      
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la simplification')
    } finally {
      setIsSimplifying(false)
    }
  }

  // Afficher l'écran de chargement
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  // Afficher l'écran d'authentification si l'utilisateur n'est pas connecté
  if (!user) {
    return <Auth onAuthSuccess={() => setUser(true)} />
  }

  return (
    <div className={`min-h-screen bg-[#F9F7F2] text-[#2D2D2D] ${useLexend ? 'font-lexend' : ''}`}>
      {/* Header flottant */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center"
      >
        {/* Menu et logo */}
        <div className="flex items-center space-x-4">
          {/* Menu Navigation */}
          <div className="relative">
            <button
              onClick={() => setShowNavMenu(!showNavMenu)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-1"
            >
              <Menu className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-600 hidden sm:inline">Menu</span>
            </button>
            
            {/* Dropdown Menu */}
            <AnimatePresence>
              {showNavMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50"
                >
                  <Link
                    href="/profile"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Mon Profil</span>
                  </Link>
                  
                  <Link
                    href="/pricing"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <Crown className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Tarifs</span>
                  </Link>
                  
                  <Link
                    href="/faq"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <HelpCircle className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">FAQ</span>
                  </Link>
                  
                  <Link
                    href="/about"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <Info className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">À propos</span>
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <MessageSquare className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Contact</span>
                  </Link>
                  
                  <div className="border-t border-gray-200 my-2"></div>
                  
                  <Link
                    href="/privacy"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <Settings className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Confidentialité</span>
                  </Link>
                  
                  <Link
                    href="/cgu"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowNavMenu(false)}
                  >
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">CGU</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Menu utilisateur */}
        <div className="flex items-center space-x-4">
          {/* Email de l'utilisateur */}
          <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600">
            <User className="h-4 w-4" />
            <span className="truncate max-w-32">{user.email}</span>
          </div>
          
          {/* Indicateur de sauvegarde */}
          <AnimatePresence>
            {saveStatus && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center space-x-1 text-xs text-gray-500"
              >
                {saveStatus === 'saving' && (
                  <>
                    <Cloud className="h-3 w-3 text-blue-500 animate-pulse" />
                    <span>Enregistrement...</span>
                  </>
                )}
                {saveStatus === 'saved' && (
                  <>
                    <Cloud className="h-3 w-3 text-green-500" />
                    <span>Enregistré</span>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="hover:bg-[#F3F0EA] text-[#7C3AED]"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </motion.header>
      
      {/* Contenu principal - Split-Card */}
      <div className="flex pt-20 h-screen items-center justify-center px-8 pb-8">
        {/* Carte principale unifiée */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl w-full max-w-6xl h-full flex overflow-hidden"
        >
          {/* Colonne Gauche - Historique (30%) */}
          <div className="w-[30%] min-w-[280px] border-r border-gray-100 flex flex-col lg:block">
            {/* Header historique */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-4 w-4 text-[#7C3AED]" />
                  <h3 className="text-sm font-semibold text-[#2D2D2D]">Historique</h3>
                </div>
              </div>
            </div>

            {/* Nouvelle conversation */}
            <div className="p-3 border-b border-gray-100">
              <button
                onClick={createNewDocument}
                disabled={!text.trim()}
                className={`w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg transition-all text-sm font-medium ${
                  !text.trim()
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#7C3AED] text-white hover:bg-[#6B2FC7]'
                }`}
              >
                <Plus className="h-3 w-3" />
                <span>Nouvelle</span>
              </button>
              {!text.trim() && (
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Écrivez quelque chose avant de créer une nouvelle discussion
                </p>
              )}
            </div>

            {/* Liste des conversations */}
            <div className="flex-1 overflow-y-auto p-3 bg-gray-50/30">
              <div className="space-y-2">
                {documents.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-500">Aucune conversation</p>
                  </div>
                ) : (
                  documents.map((doc) => (
                    <div
                      key={doc.id}
                      className={`group relative p-3 rounded-lg cursor-pointer transition-all ${
                        currentDocId === doc.id
                          ? 'bg-[#7C3AED] text-white shadow-sm'
                          : 'hover:bg-white text-gray-700 border border-gray-200'
                      }`}
                      onClick={() => loadDocument(doc)}
                      onMouseEnter={() => setHoveredDoc(doc.id)}
                      onMouseLeave={() => setHoveredDoc(null)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h4 className={`text-xs font-medium truncate mb-1 ${
                            currentDocId === doc.id ? 'text-white' : 'text-gray-900'
                          }`}>
                            {doc.title === 'Nouveau document' 
                              ? `Conversation du ${new Date(doc.updated_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`
                              : doc.title
                            }
                          </h4>
                          <div className={`text-xs ${
                            currentDocId === doc.id ? 'text-white/70' : 'text-gray-500'
                          }`}>
                            {new Date(doc.updated_at).toLocaleDateString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        </div>
                        
                        {/* Bouton suppression */}
                        {hoveredDoc === doc.id && currentDocId !== doc.id && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteDocument(doc.id)
                            }}
                            className={`p-1 rounded transition-colors ${
                              currentDocId === doc.id
                                ? 'hover:bg-white/20 text-white'
                                : 'hover:bg-red-50 text-red-500'
                            }`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Séparateur */}
          <div className="w-1 bg-gray-100" />

          {/* Colonne Droite - Éditeur (70%) */}
          <div className="flex-1 flex flex-col">
            {/* Header éditeur */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <input
                  type="text"
                  value={documentTitle}
                  onChange={(e) => setDocumentTitle(e.target.value)}
                  className="text-lg font-medium text-[#7C3AED] bg-transparent border-none focus:outline-none placeholder-gray-400 flex-1"
                  placeholder="Titre du document..."
                />
                
                {/* Actions rapides */}
                {text && (
                  <div className="flex space-x-2 ml-4">
                    <Button
                      onClick={() => navigator.clipboard.writeText(text)}
                      variant="ghost"
                      size="sm"
                      className="hover:bg-[#F3F0EA] text-[#7C3AED]"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => console.log('Export PDF clicked')}
                      variant="ghost"
                      size="sm"
                      className="hover:bg-[#F3F0EA] text-[#7C3AED]"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Zone d'écriture */}
            <div className="flex-1 relative p-6">
              {/* Message d'erreur */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-2 left-2 right-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs z-20"
                  >
                    {error}
                    <button
                      onClick={() => setError(null)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Options de simplification */}
              <AnimatePresence>
                {showSimplifications && simplifications.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-2 left-2 right-2 bg-white border border-[#7C3AED] rounded-lg p-3 z-20 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-[#7C3AED]">Options de simplification :</h4>
                      <button
                        onClick={() => setShowSimplifications(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        ×
                      </button>
                    </div>
                    <div className="space-y-2">
                      {simplifications.map((simplification, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setText(simplification)
                            setShowSimplifications(false)
                          }}
                          className={`w-full text-left p-2 rounded text-sm transition-colors ${
                            text === simplification
                              ? 'bg-[#7C3AED] text-white'
                              : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          {simplification}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Indicateur de jetons */}
              <div className="absolute top-2 right-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="text-xs text-gray-600">Jetons restants :</div>
                  <div className={`text-sm font-semibold ${
                    dailyTokens === 0 ? 'text-red-500' : 
                    dailyTokens <= 1 ? 'text-orange-500' : 
                    dailyTokens <= 2 ? 'text-yellow-500' : 
                    'text-green-500'
                  }`}>
                    {dailyTokens}/{maxTokens === 999999 ? '∞' : maxTokens}
                  </div>
                </div>
                {userPlan === 'free' && (
                  <div className="text-xs text-gray-500 mt-1">
                    Gratuit : 7 par jour
                  </div>
                )}
                {userPlan === 'monthly' && (
                  <div className="text-xs text-gray-500 mt-1">
                    Mensuel : 50 par jour
                  </div>
                )}
                {userPlan === 'annual' && (
                  <div className="text-xs text-gray-500 mt-1">
                    Annuel : Illimité
                  </div>
                )}
              </div>

              <textarea
                value={isStreaming ? streamingText : text}
                onChange={handleTextChange}
                placeholder="Commencez à écrire votre texte ici..."
                disabled={isStreaming}
                className={`w-full h-full resize-none border-none focus:ring-0 focus:outline-none text-xl leading-relaxed bg-transparent ${
                  isReadingMode ? 'opacity-60' : 'opacity-100'
                } ${isStreaming ? 'cursor-wait' : ''}`}
              />
              
              {/* Animation de streaming */}
              {isStreaming && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-4 right-4 flex items-center space-x-2"
                >
                  <div className="w-2 h-2 bg-[#7C3AED] rounded-full animate-pulse" />
                  <span className="text-xs text-[#7C3AED]">IA en cours...</span>
                </motion.div>
              )}
              
              {/* Indicateur de sauvegarde */}
              <AnimatePresence>
                {saveStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 right-4 flex items-center space-x-1 text-xs text-gray-500 bg-white px-2 py-1 rounded-full shadow-sm border border-gray-200"
                  >
                    {saveStatus === 'saving' && (
                      <>
                        <Cloud className="h-3 w-3 text-blue-500 animate-pulse" />
                        <span>Enregistrement...</span>
                      </>
                    )}
                    {saveStatus === 'saved' && (
                      <>
                        <Cloud className="h-3 w-3 text-green-500" />
                        <span>Enregistré</span>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Compteur de mots */}
              <div className="absolute bottom-4 left-4 text-sm text-gray-400">
                {wordCount} mots
              </div>
            </div>

            {/* Barre d'outils unifiée */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center justify-center space-x-4">
                {/* Bouton Police */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setUseLexend(!useLexend)}
                  className="p-2 rounded-full hover:bg-[#F3F0EA] transition-colors"
                >
                  <Type className="h-4 w-4 text-[#7C3AED]" />
                </motion.button>

                {/* Séparateur */}
                <div className="w-px h-4 bg-gray-200" />

                {/* Contrôles Audio */}
                <div className="flex items-center space-x-2">
                  <Volume2 className="h-4 w-4 text-[#7C3AED]" />
                  <Slider
                    value={readingSpeed}
                    onValueChange={setReadingSpeed}
                    max={2}
                    min={0.5}
                    step={0.1}
                    className="w-20"
                  />
                  <span className="text-xs text-gray-600 min-w-[2rem]">
                    {readingSpeed[0].toFixed(1)}x
                  </span>
                  <Button
                    onClick={isReading ? stopReading : startReading}
                    disabled={!text || isStreaming}
                    variant="ghost"
                    size="sm"
                    className="hover:bg-[#F3F0EA] text-[#7C3AED]"
                  >
                    {isReading ? 'Arrêter' : 'Lire'}
                  </Button>
                </div>

                {/* Séparateur */}
                <div className="w-px h-4 bg-gray-200" />

                {/* Actions IA */}
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={correctText}
                    disabled={!text || isCorrecting || isStreaming}
                    variant="ghost"
                    size="sm"
                    className="hover:bg-[#F3F0EA] text-[#7C3AED] relative"
                  >
                    {isCorrecting && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="absolute left-2"
                      >
                        <Wand2 className="h-3 w-3" />
                      </motion.div>
                    )}
                    {!isCorrecting && <Wand2 className="mr-1 h-3 w-3" />}
                    <span className={isCorrecting ? 'ml-5 text-xs' : 'mr-1 text-xs'}>
                      {isCorrecting ? 'Correction...' : 'Corriger'}
                    </span>
                  </Button>

                  <Button
                    onClick={simplifyText}
                    disabled={!text || isSimplifying || isStreaming}
                    variant="ghost"
                    size="sm"
                    className="hover:bg-[#F3F0EA] text-[#7C3AED] relative"
                  >
                    {isSimplifying && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="absolute left-2"
                      >
                        <Sparkles className="h-3 w-3" />
                      </motion.div>
                    )}
                    {!isSimplifying && <Sparkles className="mr-1 h-3 w-3" />}
                    <span className={isSimplifying ? 'ml-5 text-xs' : 'mr-1 text-xs'}>
                      {isSimplifying ? 'Simplification...' : 'Simplifier'}
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal de limitation atteinte */}
      <AnimatePresence>
        {showLimitModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowLimitModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚫</span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">Limite quotidienne atteinte</h3>
                
                <p className="text-gray-600 mb-6">
                  Limite quotidienne atteinte. Passez au Plan Pro pour 50 corrections/jour ou à l'Annuel pour l'illimité !
                </p>

                <div className="space-y-3">
                  <Link href="/pricing">
                    <Button className="w-full h-12 bg-[#7C3AED] hover:bg-[#6D28D9]">
                      Passer au Plan Pro - 3,50 $US/mois
                    </Button>
                  </Link>
                  
                  <Button
                    variant="outline"
                    className="w-full h-12"
                    onClick={() => setShowLimitModal(false)}
                  >
                    Plus tard
                  </Button>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  Revenez demain pour 3 nouvelles corrections gratuites
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
