"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Mail, MessageCircle, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simuler l'envoi (à remplacer avec une vraie API)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Message envoyé !
          </h1>
          <p className="text-gray-600 mb-6">
            Nous vous répondrons dans les plus brefs délais.
          </p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-[#7C3AED] text-white px-6 py-3 rounded-xl hover:bg-[#6B2FC7] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l'éditeur</span>
          </Link>
        </motion.div>
      </div>
    )
  }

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
          <h1 className="text-xl font-bold text-gray-800">Contact</h1>
        </div>
      </motion.header>

      {/* Contenu */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-[#7C3AED] mb-6 flex items-center">
              <MessageCircle className="h-6 w-6 mr-3" />
              Envoyez-nous un message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  placeholder="Jean Dupont"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  placeholder="votre@email.com"
                />
              </div>

              {/* Sujet */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Sujet
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  placeholder="Question sur l'utilisation"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent resize-none"
                  placeholder="Décrivez votre question ou votre problème..."
                />
              </div>

              {/* Bouton envoi */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#7C3AED] text-white py-3 rounded-xl font-medium hover:bg-[#6B2FC7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Envoyer le message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Informations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Email direct */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-[#7C3AED] mb-4 flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                Contact direct
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email général</p>
                  <a 
                    href="mailto:contact@dyslexiawrite.com"
                    className="text-[#7C3AED] hover:text-[#6B2FC7] font-medium"
                  >
                    contact@dyslexiawrite.com
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Support technique</p>
                  <a 
                    href="mailto:support@dyslexiawrite.com"
                    className="text-[#7C3AED] hover:text-[#6B2FC7] font-medium"
                  >
                    support@dyslexiawrite.com
                  </a>
                </div>
              </div>
            </div>

            {/* Temps de réponse */}
            <div className="bg-[#F3F0EA] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Temps de réponse
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• <strong>Support technique :</strong> 24-48h</p>
                <p>• <strong>Questions générales :</strong> 48-72h</p>
                <p>• <strong>Urgences :</strong> Dans la journée</p>
              </div>
            </div>

            {/* Infos utiles */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Avant de nous contacter
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• Consultez notre <Link href="/cgu" className="text-[#7C3AED] hover:underline">FAQ</Link></p>
                <p>• Vérifiez les <Link href="/cgu" className="text-[#7C3AED] hover:underline">CGU</Link></p>
                <p>• Testez avec un autre navigateur</p>
                <p>• Videz votre cache et cookies</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.main>
    </div>
  )
}
