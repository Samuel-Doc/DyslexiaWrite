"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Shield, Eye, Database, Lock, Cookie, CheckCircle } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#F9F7F2]">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center space-x-2 text-[#7C3AED] hover:text-[#6B2FC7] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l'éditeur</span>
          </Link>
          <h1 className="text-xl font-bold text-gray-800">Politique de Confidentialité</h1>
        </div>
      </motion.header>

      {/* Contenu */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4 flex items-center">
              <Shield className="h-6 w-6 mr-3" />
              Notre engagement
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Chez DyslexiaWrite, la protection de vos données personnelles est notre priorité absolue. 
              Cette politique explique comment nous collectons, utilisons et protégeons vos informations.
            </p>
          </section>

          {/* Données collectées */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4 flex items-center">
              <Database className="h-6 w-6 mr-3" />
              Données collectées
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Ce que nous collectons
                </h3>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Email et mot de passe (connexion)</li>
                  <li>• Documents que vous créez</li>
                  <li>• Préférences d'utilisation</li>
                  <li>• Données d'utilisation anonymisées</li>
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h3 className="font-semibold text-red-800 mb-2 flex items-center">
                  <Eye className="h-4 w-4 mr-2" />
                  Ce que nous ne collectons pas
                </h3>
                <ul className="space-y-2 text-sm text-red-700">
                  <li>• Données bancaires (via Stripe)</li>
                  <li>• Historique de navigation</li>
                  <li>• Données personnelles sensibles</li>
                  <li>• Informations de géolocalisation</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Utilisation des données */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4 flex items-center">
              <Lock className="h-6 w-6 mr-3" />
              Utilisation de vos données
            </h2>
            <div className="space-y-4 text-gray-600">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h3 className="font-semibold text-blue-800 mb-2">Pour fournir le service</h3>
                <ul className="space-y-1 text-sm text-blue-700">
                  <li>• Authentifier votre compte</li>
                  <li>• Sauvegarder vos documents</li>
                  <li>• Personnaliser votre expérience</li>
                </ul>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <h3 className="font-semibold text-purple-800 mb-2">Pour améliorer le service</h3>
                <ul className="space-y-1 text-sm text-purple-700">
                  <li>• Analyser les tendances d'utilisation</li>
                  <li>• Détecter et corriger les erreurs</li>
                  <li>• Optimiser les performances</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Protection */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4">Mesures de sécurité</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mt-1">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Chiffrement</h3>
                    <p className="text-sm text-gray-600">Toutes vos données sont chiffrées AES-256</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mt-1">
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Base de données sécurisée</h3>
                    <p className="text-sm text-gray-600">Hébergement sur Supabase avec RLS</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mt-1">
                    <Cookie className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Cookies minimaux</h3>
                    <p className="text-sm text-gray-600">Uniquement pour la session utilisateur</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mt-1">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">RGPD conforme</h3>
                    <p className="text-sm text-gray-600">Respect des réglementations européennes</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Vos droits */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4">Vos droits RGPD</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Droit d'accès</h3>
                    <p className="text-sm text-gray-600">Consultez toutes vos données personnelles</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Droit de modification</h3>
                    <p className="text-sm text-gray-600">Mettez à jour vos informations</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Droit de suppression</h3>
                    <p className="text-sm text-gray-600">Supprimez votre compte et toutes vos données</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Droit de portabilité</h3>
                    <p className="text-sm text-gray-600">Exportez vos documents à tout moment</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Conservation */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4">Durée de conservation</h2>
            <div className="space-y-3 text-gray-600">
              <p><strong>Documents :</strong> Tant que votre compte est actif</p>
              <p><strong>Compte inactif :</strong> 2 ans après dernière connexion</p>
              <p><strong>Suppression :</strong> Immédiate et définitive sur demande</p>
            </div>
          </section>

          {/* Partage */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4">Partage des données</h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-800 font-semibold mb-2">Nous ne partageons jamais vos données avec :</p>
              <ul className="space-y-1 text-sm text-red-700">
                <li>• Des tiers à des fins commerciales</li>
                <li>• Des agences de publicité</li>
                <li>• Des services d'analyse externes</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                Exception : Uniquement avec votre consentement explicite ou obligation légale
              </p>
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-4">Contact DPO</h2>
            <p className="text-gray-600 leading-relaxed">
              Pour toute question sur cette politique ou pour exercer vos droits, 
              contactez notre Délégué à la Protection des Données :
            </p>
            <div className="bg-[#F3F0EA] rounded-xl p-4 mt-4">
              <p className="font-medium text-[#7C3AED]">dpo@dyslexiawrite.com</p>
            </div>
          </section>

          {/* Date */}
          <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </motion.main>
    </div>
  )
}
