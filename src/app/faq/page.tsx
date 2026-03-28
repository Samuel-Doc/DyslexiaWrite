"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ChevronDown, ChevronUp, HelpCircle, MessageCircle, Star, Shield } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqData: FAQItem[] = [
  {
    category: "Général",
    question: "Qu'est-ce que DyslexiaWrite ?",
    answer: "DyslexiaWrite est un éditeur de texte intelligent spécialement conçu pour les personnes dyslexiques. Il propose des fonctionnalités de correction orthographique, de simplification de texte en langage FALC (Facile À Lire et à Comprendre), et des outils d'accessibilité comme la lecture audio à vitesse ajustable."
  },
  {
    category: "Général",
    question: "DyslexiaWrite est-il gratuit ?",
    answer: "DyslexiaWrite propose un essai gratuit avec des fonctionnalités limitées. Pour accéder à toutes les fonctionnalités (corrections illimitées, simplification FALC, sauvegarde cloud), vous pouvez souscrire à nos abonnements Mensuel (3,50$/mois) ou Annuel (23$/an avec 45% d'économie)."
  },
  {
    category: "Fonctionnalités",
    question: "Comment fonctionne la correction orthographique ?",
    answer: "Notre IA analyse votre texte en temps réel et corrige les erreurs orthographiques courantes chez les personnes dyslexiques. La correction respecte le contexte et propose des alternatives adaptées. Vous pouvez accepter ou refuser chaque suggestion."
  },
  {
    category: "Fonctionnalités",
    question: "Qu'est-ce que le mode FALC ?",
    answer: "Le mode FALC (Facile À Lire et à Comprendre) transforme vos textes complexes en textes simples. Il utilise des mots courants, des phrases courtes, et une structure claire pour rendre la lecture plus accessible aux personnes dyslexiques."
  },
  {
    category: "Fonctionnalités",
    question: "Puis-je ajuster la vitesse de lecture audio ?",
    answer: "Oui ! Vous pouvez ajuster la vitesse de lecture de 0.5x (plus lent) à 2x (plus rapide) selon votre préférence. La lecture utilise une voix naturelle et met en évidence les mots lus."
  },
  {
    category: "Compte",
    question: "Comment créer un compte ?",
    answer: "Cliquez sur 'S'inscrire' sur la page d'accueil, remplissez votre email et choisissez un mot de passe. Vous recevrez un email de confirmation pour valider votre compte. L'inscription est gratuite et ne prend que 2 minutes."
  },
  {
    category: "Compte",
    question: "Puis-je changer d'abonnement ?",
    answer: "Oui, vous pouvez changer d'abonnement à tout moment depuis votre profil utilisateur. Le changement sera effectif au début de la prochaine période de facturation. Vous pouvez aussi annuler votre abonnement à tout moment."
  },
  {
    category: "Compte",
    question: "Mes données sont-elles sécurisées ?",
    answer: "Absolument. Toutes vos données sont chiffrées et stockées sur des serveurs sécurisés. Nous respectons le RGPD et ne partageons jamais vos informations avec des tiers. Vous pouvez supprimer votre compte et toutes vos données à tout moment."
  },
  {
    category: "Technique",
    question: "Sur quels navigateurs DyslexiaWrite fonctionne-t-il ?",
    answer: "DyslexiaWrite fonctionne sur tous les navigateurs modernes : Chrome, Firefox, Safari, Edge. Nous recommandons d'utiliser la dernière version de votre navigateur pour une expérience optimale."
  },
  {
    category: "Technique",
    question: "Puis-je utiliser DyslexiaWrite sur mobile ?",
    answer: "Oui, DyslexiaWrite est entièrement responsive et fonctionne sur smartphones et tablettes. L'interface s'adapte automatiquement à la taille de votre écran pour une expérience mobile optimale."
  },
  {
    category: "Facturation",
    question: "Quels modes de paiement acceptez-vous ?",
    answer: "Nous acceptons toutes les cartes de crédit (Visa, Mastercard, American Express) via Stripe. Tous les paiements sont sécurisés et cryptés."
  },
  {
    category: "Facturation",
    question: "Puis-je obtenir un remboursement ?",
    answer: "Nous offrons une garantie de satisfaction de 14 jours. Si vous n'êtes pas satisfait de DyslexiaWrite, contactez-nous dans les 14 jours suivant votre achat pour un remboursement complet."
  }
]

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous')

  const categories = ['Tous', ...Array.from(new Set(faqData.map(item => item.category)))]
  
  const filteredFAQ = selectedCategory === 'Tous' 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory)

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  return (
    <div className="min-h-screen bg-[#F9F7F2]">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b px-4 sm:px-6 lg:px-8 py-4"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center space-x-2 text-[#7C3AED] hover:text-[#6B2FC7] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l'éditeur</span>
          </Link>
        </div>
      </motion.header>

      {/* Contenu */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-2xl font-bold text-[#2D2D2D]">FAQ</h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Questions Fréquemment Posées
          </h2>
          <p className="text-lg text-gray-600">
            Trouvez des réponses à vos questions sur DyslexiaWrite
          </p>
        </motion.div>

        {/* Filtres par catégorie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8 justify-center"
        >
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQ.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <span className="text-[#7C3AED] mt-1">
                    {item.category === 'Général' && <HelpCircle className="h-4 w-4" />}
                    {item.category === 'Fonctionnalités' && <Star className="h-4 w-4" />}
                    {item.category === 'Compte' && <Shield className="h-4 w-4" />}
                    {item.category === 'Technique' && <MessageCircle className="h-4 w-4" />}
                    {item.category === 'Facturation' && <Star className="h-4 w-4" />}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.question}</h3>
                    <span className="text-xs text-gray-500 mt-1">{item.category}</span>
                  </div>
                </div>
                {openItems.includes(index) ? (
                  <ChevronUp className="h-4 w-4 text-gray-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                )}
              </button>
              
              {openItems.includes(index) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-4"
                >
                  <div className="pl-7 text-gray-600 leading-relaxed">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            Vous ne trouvez pas votre réponse ?
          </h3>
          <p className="mb-6 opacity-90">
            Notre équipe est là pour vous aider. Contactez-nous directement !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center space-x-2 bg-white text-[#7C3AED] px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors font-medium"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Contacter le support</span>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center space-x-2 bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl hover:bg-white hover:text-[#7C3AED] transition-colors font-medium"
            >
              <Star className="h-4 w-4" />
              <span>Voir les tarifs</span>
            </Link>
          </div>
        </motion.div>
      </motion.main>
    </div>
  )
}
