"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, User, Mail, Phone, Calendar, Crown, CreditCard, Settings, LogOut, CheckCircle, AlertCircle, Zap, TrendingUp, Download } from 'lucide-react'
import { getUserProfile, updateProfile, getUserSubscription, cancelSubscription } from '@/app/actions/profile'
import { getCurrentUser, onAuthStateChange } from '@/lib/auth'
import { useToastContext } from '@/contexts/ToastContext'
import { useTheme } from '@/contexts/ThemeContext'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export default function Profile() {
  const { success, error } = useToastContext()
  const { theme } = useTheme()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [subscription, setSubscription] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [formData, setFormData] = useState({
    full_name: '',
    phone: ''
  })
  const [dailyTokens, setDailyTokens] = useState(() => {
    // Récupérer les jetons depuis localStorage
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
    return 7
  })

  useEffect(() => {
    // Vérifier l'état de l'authentification au chargement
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

  useEffect(() => {
    if (user) {
      loadUserData()
    }
  }, [user])

  const loadUserData = async () => {
    try {
      const profileData = await getUserProfile()
      const subData = await getUserSubscription()

      if (profileData.user) {
        setProfile(profileData.profile)
        setFormData({
          full_name: profileData.profile?.full_name || '',
          phone: profileData.profile?.phone || ''
        })
      }

      if (subData.subscription) {
        setSubscription(subData.subscription)
      }
    } catch (error) {
      error('Erreur de chargement', 'Impossible de charger vos données')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUpdating(true)
    setMessage(null)

    try {
      const formDataObj = new FormData()
      formDataObj.append('full_name', formData.full_name)
      formDataObj.append('phone', formData.phone)

      const result = await updateProfile(formDataObj)

      if (result.success) {
        setProfile(result.profile)
        setMessage({ type: 'success', text: 'Profil mis à jour avec succès' })
        success('Profil mis à jour', 'Vos informations ont été enregistrées avec succès')
      } else {
        setMessage({ type: 'error', text: result.error || 'Erreur lors de la mise à jour du profil' })
        error('Erreur de mise à jour', result.error || 'Une erreur est survenue')
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erreur serveur' })
      error('Erreur technique', 'Une erreur inattendue est survenue')
    } finally {
      setUpdating(false)
    }
  }

  const handleCancelSubscription = async () => {
    if (!confirm('Êtes-vous sûr de vouloir annuler votre abonnement ? Vous perdrez l\'accès aux fonctionnalités premium à la fin de la période de facturation.')) {
      return
    }

    try {
      const result = await cancelSubscription()
      if (result.success) {
        setSubscription(null)
        setMessage({ type: 'success', text: 'Abonnement annulé avec succès' })
        success('Abonnement annulé', 'Votre abonnement a été annulé et restera actif jusqu\'à la fin de la période')
      } else {
        setMessage({ type: 'error', text: result.error || 'Erreur lors de l\'annulation de l\'abonnement' })
        error('Erreur d\'annulation', result.error || 'Impossible d\'annuler votre abonnement')
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur serveur' })
      error('Erreur technique', 'Une erreur inattendue est survenue')
    }
  }

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' })
      if (response.ok) {
        success('Déconnexion réussie', 'À bientôt sur DyslexiaWrite !')
        setTimeout(() => {
          window.location.href = '/'
        }, 1000)
      } else {
        error('Erreur de déconnexion', 'Impossible de se déconnecter')
      }
    } catch (err) {
      error('Erreur technique', 'Une erreur est survenue lors de la déconnexion')
    }
  }

  const handleExportData = () => {
    try {
      const userData = {
        profile: {
          email: user.email,
          full_name: profile?.full_name || '',
          phone: profile?.phone || '',
          created_at: user.created_at
        },
        subscription: subscription ? {
          plan: subscription.plan,
          status: subscription.status,
          current_period_end: subscription.current_period_end
        } : null,
        export_date: new Date().toISOString()
      }

      const dataStr = JSON.stringify(userData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `dyslexiawrite-data-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      success('Données exportées', 'Vos données ont été téléchargées avec succès')
    } catch (err) {
      error('Erreur d\'export', 'Impossible d\'exporter vos données')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#7C3AED]"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Non connecté</h1>
          <p className="text-gray-600 mb-6">Vous devez être connecté pour accéder à votre profil</p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-[#7C3AED] text-white px-6 py-3 rounded-xl hover:bg-[#6B2FC7] transition-colors"
          >
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border-b px-4 sm:px-6 lg:px-8 py-4"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link
              href="/"
              className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Retour à l'éditeur</span>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Message */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-4`}
        >
          <div className={`p-4 rounded-xl flex items-center space-x-3 ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
            <span>{message.text}</span>
          </div>
        </motion.div>
      )}

      {/* Contenu */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Infos principales */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations personnelles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="h-5 w-5 mr-2 text-[#7C3AED]" />
                Informations personnelles
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email (non modifiable) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4 inline mr-1" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">L'email ne peut pas être modifié</p>
                </div>

                {/* Nom complet */}
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                    placeholder="Jean Dupont"
                  />
                </div>

                {/* Téléphone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4 inline mr-1" />
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                {/* Date d'inscription */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Date d'inscription
                  </label>
                  <input
                    type="text"
                    value={new Date(user.created_at).toLocaleDateString('fr-FR')}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="w-full bg-[#7C3AED] text-white py-3 rounded-xl font-medium hover:bg-[#6B2FC7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {updating ? 'Mise à jour...' : 'Mettre à jour le profil'}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Abonnement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Crown className="h-5 w-5 mr-2 text-[#7C3AED]" />
                Abonnement
              </h3>
              
              {subscription ? (
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Plan {subscription.plan === 'monthly' ? 'Mensuel' : 'Annuel'}</span>
                      <CheckCircle className="h-5 w-5" />
                    </div>
                    <p className="text-sm opacity-90">
                      {subscription.plan === 'monthly' ? '3,50$/mois' : '23$/an'}
                    </p>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <p>Statut: <span className="font-medium text-green-600">Actif</span></p>
                    <p>Renouvellement: {new Date(subscription.current_period_end).toLocaleDateString('fr-FR')}</p>
                  </div>

                  <div className="space-y-2">
                    <Link
                      href="/pricing"
                      className="w-full block text-center bg-[#7C3AED] text-white py-2 rounded-xl hover:bg-[#6B2FC7] transition-colors font-medium"
                    >
                      <CreditCard className="h-4 w-4 inline mr-1" />
                      Gérer l'abonnement
                    </Link>
                    <button
                      onClick={handleCancelSubscription}
                      className="w-full bg-red-50 text-red-600 py-2 rounded-xl hover:bg-red-100 transition-colors font-medium"
                    >
                      Annuler l'abonnement
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <p className="text-gray-600 mb-2">Compte gratuit</p>
                    <p className="text-sm text-gray-500">Fonctionnalités limitées</p>
                  </div>
                  
                  <Link
                    href="/pricing"
                    className="w-full block text-center bg-[#7C3AED] text-white py-2 rounded-xl hover:bg-[#6B2FC7] transition-colors font-medium"
                  >
                    <Crown className="h-4 w-4 inline mr-1" />
                    Passer à Premium
                  </Link>
                </div>
              )}
            </motion.div>

            {/* Statistiques d'utilisation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-[#7C3AED]" />
                Statistiques d'utilisation
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-700">Jetons disponibles</span>
                    <Zap className="h-5 w-5 text-[#7C3AED]" />
                  </div>
                  <div className="text-2xl font-bold text-[#7C3AED]">
                    {dailyTokens}/7
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {dailyTokens === 0 
                      ? 'Vous avez utilisé tous vos jetons pour aujourd\'hui' 
                      : dailyTokens <= 2
                      ? `Il vous reste ${dailyTokens} jetons aujourd'hui`
                      : `Vous avez ${dailyTokens} jetons disponibles`
                    }
                  </p>
                </div>
                
                <div className="text-sm text-gray-500 text-center">
                  <p>Les jetons se réinitialisent automatiquement chaque jour à minuit</p>
                  <p className="mt-1">Passez à Premium pour avoir 50 jetons par jour</p>
                </div>
              </div>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-[#7C3AED]" />
                Actions rapides
              </h3>
              
              <div className="space-y-2">
                <button
                  onClick={handleExportData}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-50 text-gray-700 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium"
                >
                  <Download className="h-4 w-4" />
                  <span>Exporter mes données</span>
                </button>
                <Link
                  href="/contact"
                  className="w-full block text-center bg-gray-50 text-gray-700 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium"
                >
                  Contacter le support
                </Link>
                <Link
                  href="/privacy"
                  className="w-full block text-center bg-gray-50 text-gray-700 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium"
                >
                  Politique de confidentialité
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-50 text-red-600 py-2 rounded-xl hover:bg-red-100 transition-colors font-medium flex items-center justify-center"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Se déconnecter
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.main>
    </div>
  )
}
