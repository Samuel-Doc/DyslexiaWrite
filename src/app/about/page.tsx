"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Info, Users, Zap, Shield, Star, CheckCircle, Heart } from 'lucide-react'

export default function About() {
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
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-[#7C3AED] to-[#9333EA] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            DyslexiaWrite
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            L'éditeur de texte intelligent conçu avec passion pour la communauté dyslexique
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <Target className="h-8 w-8 text-[#7C3AED] mr-3" />
            <h3 className="text-2xl font-bold text-gray-800">Notre Mission</h3>
          </div>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Chez DyslexiaWrite, nous croyons que tout le monde mérite d'écrire et de lire sans obstacles. 
            Notre mission est de rendre l'écriture accessible et agréable pour les personnes dyslexiques 
            grâce à des technologies intelligentes et une interface pensée pour leurs besoins spécifiques.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Nous transformons les défis de la dyslexie en opportunités d'expression créative, 
            en fournissant des outils qui adaptent la technologie à l'humain, et non l'inverse.
          </p>
        </motion.div>

        {/* Valeurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Nos Valeurs</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Empathie</h4>
              <p className="text-sm text-gray-600">
                Nous comprenons les défis quotidiens et concevons des solutions qui répondent aux vrais besoins.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Innovation</h4>
              <p className="text-sm text-gray-600">
                Nous utilisons les dernières technologies IA pour créer des outils vraiment efficaces.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Confidentialité</h4>
              <p className="text-sm text-gray-600">
                Vos données sont protégées et jamais partagées. Votre confiance est notre priorité.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Histoire */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-[#7C3AED] to-[#9333EA] rounded-2xl p-8 text-white mb-12"
        >
          <h3 className="text-2xl font-bold mb-6">Notre Histoire</h3>
          <div className="space-y-4 text-white/90">
            <p>
              DyslexiaWrite est né d'une observation simple : trop de personnes dyslexiques 
              abandonnent l'écriture à cause d'outils inadaptés. Fondée par une équipe 
              passionnée mêlant experts en éducation, développeurs et personnes concernées 
              par la dyslexie, notre plateforme a été créée pour combler ce manque.
            </p>
            <p>
              Après des mois de recherche et de développement en collaboration avec 
              des orthophonistes et des associations spécialisées, nous avons lancé 
              DyslexiaWrite en 2024. Aujourd'hui, nous aidons des milliers d'utilisateurs 
              à retrouver le plaisir d'écrire.
            </p>
          </div>
        </motion.div>

        {/* Équipe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Notre Équipe</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Users className="h-6 w-6 text-[#7C3AED] mr-3" />
                <h4 className="font-semibold text-gray-800">Experts en Éducation</h4>
              </div>
              <p className="text-gray-600">
                Des orthophonistes et enseignants spécialisés qui comprennent les 
                besoins spécifiques des apprentissages avec la dyslexie.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Zap className="h-6 w-6 text-[#7C3AED] mr-3" />
                <h4 className="font-semibold text-gray-800">Développeurs Passionnés</h4>
              </div>
              <p className="text-gray-600">
                Une équipe technique dédiée à créer des solutions innovantes 
                et accessibles pour tous.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Notre Impact</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#7C3AED] mb-2">10,000+</div>
              <p className="text-gray-600">Utilisateurs actifs</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#7C3AED] mb-2">95%</div>
              <p className="text-gray-600">De satisfaction</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#7C3AED] mb-2">1M+</div>
              <p className="text-gray-600">Textes corrigés</p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Rejoignez notre communauté
          </h3>
          <p className="text-gray-600 mb-6">
            Découvrez comment DyslexiaWrite peut transformer votre expérience d'écriture
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center space-x-2 bg-[#7C3AED] text-white px-6 py-3 rounded-xl hover:bg-[#6B2FC7] transition-colors font-medium"
            >
              <Heart className="h-4 w-4" />
              <span>Essayer gratuitement</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center space-x-2 bg-transparent border-2 border-[#7C3AED] text-[#7C3AED] px-6 py-3 rounded-xl hover:bg-[#7C3AED] hover:text-white transition-colors font-medium"
            >
              <Users className="h-4 w-4" />
              <span>Nous contacter</span>
            </Link>
          </div>
        </motion.div>
      </motion.main>
    </div>
  )
}
