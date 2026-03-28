import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_WEBHOOK_SECRET!, {
  apiVersion: '2026-03-25.dahlia',
})

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = headers().get('stripe-signature')

    if (!signature) {
      return NextResponse.json({ error: 'Missing stripe signature' }, { status: 400 })
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    // Gérer les événements pertinents
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        
        if (session.metadata?.user_id && session.metadata?.plan) {
          const userId = session.metadata.user_id
          const plan = session.metadata.plan
          const customerId = session.customer as string
          const subscriptionId = session.subscription as string

          console.log('🎉 Payment completed:', { userId, plan, customerId, subscriptionId })

          // Mettre à jour le profil utilisateur
          const { error } = await supabase
            .from('profiles')
            .update({
              is_pro: true,
              plan: plan,
              customer_id: customerId,
              subscription_id: subscriptionId,
              updated_at: new Date().toISOString(),
            })
            .eq('id', userId)

          if (error) {
            console.error('Error updating user profile:', error)
            return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
          }

          console.log('✅ User profile updated successfully')
        }
        break
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        console.log('💳 Payment succeeded for invoice:', invoice.id)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        const customerId = subscription.customer as string

        console.log('❌ Subscription cancelled:', customerId)

        // Mettre à jour le profil utilisateur
        const { error } = await supabase
          .from('profiles')
          .update({
            is_pro: false,
            plan: null,
            customer_id: null,
            subscription_id: null,
            updated_at: new Date().toISOString(),
          })
          .eq('customer_id', customerId)

        if (error) {
          console.error('Error updating user profile on cancellation:', error)
        }
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}
