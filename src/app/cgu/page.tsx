import { Metadata } from "next"
import { ArrowLeft, FileText, Shield, CreditCard, AlertTriangle, Lock, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation - DyslexiaWrite",
  description: "Conditions Générales d'Utilisation du service DyslexiaWrite.com",
}

export default function CGU() {
  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2D2D2D]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-[#7C3AED] hover:text-[#6B2FC7] transition-colors mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à l'accueil
          </Link>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <FileText className="h-8 w-8 text-[#7C3AED] mr-3" />
              <h1 className="text-3xl font-bold text-[#2D2D2D]">
                Conditions Générales d'Utilisation
              </h1>
            </div>
            
            <div className="text-sm text-gray-600 mb-8">
              <p>Dernière mise à jour : 27 Mars 2026</p>
            </div>

            {/* Contenu des CGU */}
            <div className="space-y-8">
              {/* Section 1 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <FileText className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    1. Objet du Service
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  DyslexiaWrite est un service d'assistance à la rédaction en ligne conçu pour aider les personnes présentant des troubles de la lecture et de l'écriture. Le service utilise des technologies d'Intelligence Artificielle (API Groq) pour corriger et simplifier des textes.
                </p>
              </section>

              {/* Section 2 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    2. Accès au Service
                  </h2>
                </div>
                <div className="space-y-3 text-gray-700">
                  <div className="bg-[#F3F0EA] rounded-lg p-4">
                    <p className="font-medium mb-2">Plan Gratuit :</p>
                    <p>Limité à un nombre défini de corrections par jour.</p>
                  </div>
                  <div className="bg-[#F3F0EA] rounded-lg p-4">
                    <p className="font-medium mb-2">Plan Pro :</p>
                    <p>Abonnement payant (3,50 $US/mois ou 23 $US/an) offrant un accès illimité et des fonctionnalités avancées.</p>
                  </div>
                  <p className="text-sm">
                    L'accès nécessite la création d'un compte via un système d'authentification sécurisé (Magic Link).
                  </p>
                </div>
              </section>

              {/* Section 3 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <Shield className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    3. Propriété Intellectuelle et Contenu
                  </h2>
                </div>
                <div className="space-y-3 text-gray-700">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="font-medium text-green-800 mb-2">Vos Textes :</p>
                    <p>Vous restez l'unique propriétaire de tous les textes que vous saisissez sur DyslexiaWrite.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="font-medium text-blue-800 mb-2">Non-Entraînement :</p>
                    <p>Nous nous engageons à ce que vos données textuelles ne soient jamais utilisées pour entraîner des modèles d'IA tiers. Vos écrits passent par l'API Groq de manière éphémère pour traitement.</p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    4. Tarification et Paiement
                  </h2>
                </div>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Les paiements sont gérés de manière sécurisée par notre prestataire Stripe.</li>
                  <li>L'abonnement est sans engagement et peut être résilié à tout moment depuis votre espace client.</li>
                  <li>Tout mois entamé est dû ; aucun remboursement partiel ne sera effectué.</li>
                </ul>
              </section>

              {/* Section 5 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    5. Responsabilité
                  </h2>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-gray-700">
                  <p className="mb-2">
                    DyslexiaWrite est un outil d'assistance. Bien que nous utilisions des modèles d'IA performants (Llama 3.1), nous ne pouvons garantir une précision de 100%. 
                  </p>
                  <p className="font-medium">
                    L'utilisateur reste responsable de la vérification finale de ses documents, particulièrement pour les usages juridiques, médicaux ou officiels.
                  </p>
                </div>
              </section>

              {/* Section 6 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <Lock className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    6. Protection des Données (RGPD)
                  </h2>
                </div>
                <p className="text-gray-700">
                  Conformément à la réglementation, vous disposez d'un droit d'accès, de modification et de suppression de vos données. Vos informations de profil sont stockées de manière sécurisée via Supabase.
                </p>
              </section>

              {/* Section 7 */}
              <section className="border-l-4 border-[#7C3AED] pl-6">
                <div className="flex items-center mb-3">
                  <div className="bg-[#7C3AED] text-white rounded-full p-2 mr-3">
                    <Mail className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">
                    7. Contact
                  </h2>
                </div>
                <div className="bg-[#F3F0EA] rounded-lg p-4">
                  <p className="text-gray-700">
                    Pour toute question : 
                    <a 
                      href="mailto:support@dyslexiawrite.com" 
                      className="text-[#7C3AED] hover:text-[#6B2FC7] font-medium ml-2"
                    >
                      support@dyslexiawrite.com
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-8 mt-12 rounded-t-2xl">
          <div className="text-center text-sm text-gray-600">
            <p>© 2026 DyslexiaWrite.com - Tous droits réservés</p>
            <div className="flex justify-center space-x-6 mt-4">
              <Link href="/contact" className="hover:text-[#7C3AED] transition-colors">Contact</Link>
              <span className="text-gray-400">•</span>
              <Link href="/cgu" className="text-[#7C3AED]">CGU</Link>
              <span className="text-gray-400">•</span>
              <Link href="/privacy" className="hover:text-[#7C3AED] transition-colors">Confidentialité</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
