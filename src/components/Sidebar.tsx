"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, FileText, Trash2, Clock, ChevronRight, MessageSquare } from 'lucide-react'
import { Document } from '@/lib/supabase'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  onDocumentSelect: (document: Document) => void
  onNewDocument: () => void
  onDeleteDocument: (documentId: string) => void
  documents: Document[]
  currentDocumentId?: string
}

export default function Sidebar({ 
  isOpen, 
  onToggle, 
  onDocumentSelect, 
  onNewDocument, 
  onDeleteDocument,
  documents,
  currentDocumentId 
}: SidebarProps) {
  const [hoveredDoc, setHoveredDoc] = useState<string | null>(null)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "À l'instant"
    if (diffMins < 60) return `Il y a ${diffMins} min`
    if (diffHours < 24) return `Il y a ${diffHours}h`
    if (diffDays === 1) return "Hier"
    if (diffDays < 7) return `Il y a ${diffDays} jours`
    
    // Format date plus détaillé pour plus vieux messages
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const generateConversationTitle = (doc: Document) => {
    // Si le titre est générique, créer un titre basé sur la date
    if (doc.title === 'Nouveau document' || !doc.title || doc.title.trim() === '') {
      const date = new Date(doc.updated_at)
      const today = new Date()
      
      // Titre selon la date
      if (date.toDateString() === today.toDateString()) {
        return `Conversation d'aujourd'hui`
      } else if (date.toDateString() === new Date(today.getTime() - 86400000).toDateString()) {
        return `Conversation d'hier`
      } else {
        return `Conversation du ${date.toLocaleDateString('fr-FR', { 
          day: 'numeric', 
          month: 'long' 
        })}`
      }
    }
    
    return doc.title
  }

  return (
    <>
      {/* Overlay mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 320 }}
            animate={{ x: 0 }}
            exit={{ x: 320 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed right-0 top-0 h-screen w-80 bg-white border-l border-gray-200 shadow-2xl z-50 lg:relative lg:z-auto"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-[#7C3AED]" />
                  <h2 className="text-lg font-semibold text-[#2D2D2D]">Conversations</h2>
                </div>
                <button
                  onClick={onToggle}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                >
                  <X className="h-4 w-4 text-gray-600" />
                </button>
              </div>

              {/* Nouvelle Conversation */}
              <div className="p-4">
                <button
                  onClick={onNewDocument}
                  className="w-full flex items-center justify-center space-x-2 bg-[#7C3AED] text-white py-3 px-4 rounded-xl hover:bg-[#6B2FC7] transition-all transform hover:scale-105 shadow-lg font-medium"
                >
                  <Plus className="h-4 w-4" />
                  <span>Nouvelle conversation</span>
                </button>
              </div>

              {/* Liste des conversations */}
              <div className="flex-1 overflow-y-auto px-4 pb-4">
                <div className="space-y-2">
                  {documents.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 text-sm">Aucune conversation</p>
                      <p className="text-gray-400 text-xs mt-1">Commencez une nouvelle conversation</p>
                    </div>
                  ) : (
                    documents.map((doc) => (
                      <motion.div
                        key={doc.id}
                        whileHover={{ x: -4 }}
                        className={`group relative p-4 rounded-xl cursor-pointer transition-all ${
                          currentDocumentId === doc.id
                            ? 'bg-[#7C3AED] text-white shadow-lg'
                            : 'hover:bg-gray-50 text-[#2D2D2D] border border-gray-200'
                        }`}
                        onClick={() => onDocumentSelect(doc)}
                        onMouseEnter={() => setHoveredDoc(doc.id)}
                        onMouseLeave={() => setHoveredDoc(null)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h3 className={`font-medium text-sm truncate mb-2 ${
                              currentDocumentId === doc.id ? 'text-white' : 'text-[#2D2D2D]'
                            }`}>
                              {generateConversationTitle(doc)}
                            </h3>
                            <div className={`flex items-center space-x-2 text-xs ${
                              currentDocumentId === doc.id ? 'text-white/80' : 'text-gray-500'
                            }`}>
                              <Clock className="h-3 w-3" />
                              <span>{formatDate(doc.updated_at)}</span>
                            </div>
                            {doc.content && (
                              <p className={`text-xs mt-2 line-clamp-2 ${
                                currentDocumentId === doc.id ? 'text-white/70' : 'text-gray-600'
                              }`}>
                                {doc.content.substring(0, 120)}...
                              </p>
                            )}
                          </div>
                          
                          {/* Bouton suppression */}
                          <AnimatePresence>
                            {hoveredDoc === doc.id && currentDocumentId !== doc.id && (
                              <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onDeleteDocument(doc.id)
                                }}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  currentDocumentId === doc.id
                                    ? 'hover:bg-white/20 text-white'
                                    : 'hover:bg-red-50 text-red-500'
                                }`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </motion.button>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Indicateur conversation active */}
                        {currentDocumentId === doc.id && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute left-2 top-1/2 transform -translate-y-1/2"
                          >
                            <ChevronRight className="h-4 w-4 text-white" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    {documents.length} conversation{documents.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
