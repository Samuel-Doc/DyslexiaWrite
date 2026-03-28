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
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 bg-card border-b px-8 py-4 flex justify-between items-center"
      >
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
        </motion.div>
      </div>
    </div>
  )
}
