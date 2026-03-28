"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CheckCircle, Home } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Success() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Rediriger vers l'app après 3 secondes
    const timer = setTimeout(() => {
      router.push('/')
    }, 3000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md mx-auto px-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-green-600" />
        </motion.div>

        <h1 className="text-3xl font-bold mb-4">Paiement réussi !</h1>
        
        <p className="text-gray-600 mb-6">
          Bienvenue dans le plan Pro DyslexiaWrite ! Vous avez maintenant accès à toutes les fonctionnalités premium.
        </p>

        <div className="bg-white rounded-lg border border-[#E5D4F1] p-6 mb-6">
          <h2 className="font-semibold mb-4">Votre abonnement inclut :</h2>
          <ul className="text-left space-y-2 text-sm text-gray-600">
            <li>✅ Corrections illimitées</li>
            <li>✅ Sauvegarde cloud automatique</li>
            <li>✅ Mode Simplifier (FALC)</li>
            <li>✅ Support prioritaire</li>
            <li>✅ Historique illimité</li>
          </ul>
        </div>

        <div className="space-y-3">
          <Link href="/">
            <Button className="w-full h-12">
              <Home className="w-4 h-4 mr-2" />
              Commencer à utiliser DyslexiaWrite
            </Button>
          </Link>
          
          <p className="text-sm text-gray-500">
            Redirection automatique dans 3 secondes...
          </p>
        </div>
      </motion.div>
    </div>
  )
}
