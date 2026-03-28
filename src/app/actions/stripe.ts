"use server"

import { createClient } from '@supabase/supabase-js'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Stripe from 'stripe'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-03-25.dahlia',
})

// Prix Stripe en euros (centimes)
const PRICES = {
  monthly: 999, // 9.99€
  annual: 9999, // 99.99€
}

export async function createCheckoutSession(plan: 'monthly' | 'annual') {
  try {
    // Récupérer l'utilisateur connecté
    const headersList = headers()
    const supabaseWithAuth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        global: {
          headers: {
            Cookie: headersList.get('cookie') || '',
          },
        },
      }
    )

    const { data: { user }, error } = await supabaseWithAuth.auth.getUser()
    
    if (error || !user) {
      throw new Error('Utilisateur non connecté')
    }

    // Créer la session Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      customer_email: user.email,
      billing_address_collection: 'auto',
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: `DyslexiaWrite - ${plan === 'monthly' ? 'Abonnement Mensuel' : 'Abonnement Annuel'}`,
              description: plan === 'monthly' 
                ? 'Accès illimité aux fonctionnalités premium - Facturation mensuelle'
                : 'Accès illimité aux fonctionnalités premium - Facturation annuelle (économisez 2 mois)',
            },
            unit_amount: PRICES[plan],
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
      metadata: {
        user_id: user.id,
        plan: plan,
      },
    })

    return { url: session.url }
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return { error: 'Erreur lors de la création de la session de paiement' }
  }
}

export async function createCustomerPortalSession(customerId: string) {
  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    })

    return { url: session.url }
  } catch (error) {
    console.error('Error creating customer portal session:', error)
    return { error: 'Erreur lors de la création du portail client' }
  }
}
