"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Star, Zap, Shield, Crown, ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import { createCheckoutSession } from "@/app/actions/stripe"
import { useToastContext } from "@/contexts/ToastContext"
import Link from "next/link"

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null)
  const { success, error } = useToastContext()

  const handleSubscribe = async (plan: 'monthly' | 'annual') => {
    setLoading(plan)
    try {
      const { url, error: stripeError } = await createCheckoutSession(plan)
      if (stripeError) {
        error('Erreur de paiement', stripeError)
      } else if (url) {
        success('Redirection vers Stripe', 'Vous allez être redirigé vers la page de paiement sécurisée')
        window.location.href = url
      }
    } catch (err) {
      error('Erreur technique', 'Une erreur est survenue lors de la création de la session de paiement')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center space-x-2 text-[#7C3AED] hover:text-[#6B2FC7] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l'éditeur</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-4">Tarifs DyslexiaWrite</h1>
          <p className="text-xl text-gray-600">Choisissez le plan qui vous convient</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg border border-[#E5D4F1] p-8 hover:shadow-lg transition-shadow"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Pro Mensuel</h2>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">3,50</span>
                <span className="text-gray-600 ml-1">$US/mois</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">50 simplifications/corrections par jour</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>50 simplifications de texte par jour</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>Sauvegarde cloud automatique</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>Mode Simplifier (FALC)</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>Lecture audio à vitesse ajustable</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>Support prioritaire</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                <span>Historique illimité</span>
              </li>
            </ul>

            <Button 
              className="w-full h-12" 
              onClick={() => handleSubscribe('monthly')}
              disabled={loading === 'monthly'}
            >
              {loading === 'monthly' ? 'Chargement...' : 'S\'abonner (Mensuel)'}
            </Button>
          </motion.div>

          {/* Annual Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-[#7C3AED] to-[#9333EA] text-white rounded-lg p-8 relative hover:shadow-xl transition-shadow"
          >
            <div className="absolute top-4 right-4">
              <div className="bg-yellow-400 text-[#2D2D2D] px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                <Crown className="h-3 w-3 mr-1" />
                Meilleure offre
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Pro Annuel</h2>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">23</span>
                <span className="ml-1">$US/an</span>
              </div>
              <p className="text-sm opacity-90 mt-1">Utilisations ILLIMITÉES</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Utilisations ILLIMITÉES</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Économie de 45%</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Sauvegarde cloud automatique</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Mode Simplifier (FALC)</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Lecture audio à vitesse ajustable</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Support VIP</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-white mr-3 mt-0.5" />
                <span>Historique illimité</span>
              </li>
            </ul>

            <Button 
              variant="secondary" 
              className="w-full h-12 bg-white text-[#7C3AED] hover:bg-gray-100 font-semibold"
              onClick={() => handleSubscribe('annual')}
              disabled={loading === 'annual'}
            >
              {loading === 'annual' ? 'Chargement...' : 'S\'abonner (Annuel) - Recommandé'}
            </Button>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Pourquoi nous choisir ?</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg border border-[#E5D4F1]">
              <Star className="h-8 w-8 text-[#7C3AED] mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Spécialisé Dyslexie</h4>
              <p className="text-sm text-gray-600">
                Conçu spécifiquement pour les besoins des personnes dyslexiques
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-[#E5D4F1]">
              <Zap className="h-8 w-8 text-[#7C3AED] mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Rapide & Efficace</h4>
              <p className="text-sm text-gray-600">
                Correction instantanée et lecture fluide pour réduire la charge mentale
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-[#E5D4F1]">
              <Shield className="h-8 w-8 text-[#7C3AED] mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Sécurisé</h4>
              <p className="text-sm text-gray-600">
                Vos données sont protégées et jamais partagées
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mention légale */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            Les tarifs sont susceptibles d'être modifiés à tout moment.
          </p>
        </div>
      </div>
    </div>
  )
}
