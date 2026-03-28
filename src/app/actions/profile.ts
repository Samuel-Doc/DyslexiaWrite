"use server"

import { createClient } from '@supabase/supabase-js'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function getUserProfile() {
  try {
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
      return { error: 'Utilisateur non connecté' }
    }

    // Récupérer le profil depuis la table profiles
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (profileError && profileError.code !== 'PGRST116') {
      return { error: 'Erreur lors de la récupération du profil' }
    }

    return { 
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
      },
      profile: profile || null
    }
  } catch (error) {
    console.error('Error getting user profile:', error)
    return { error: 'Erreur serveur' }
  }
}

export async function updateProfile(formData: FormData) {
  try {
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
      return { error: 'Utilisateur non connecté' }
    }

    const fullName = formData.get('full_name') as string
    const phone = formData.get('phone') as string

    const { data: profile, error: updateError } = await supabase
      .from('profiles')
      .upsert({
        user_id: user.id,
        full_name: fullName,
        phone: phone,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (updateError) {
      return { error: 'Erreur lors de la mise à jour du profil' }
    }

    return { success: true, profile }
  } catch (error) {
    console.error('Error updating profile:', error)
    return { error: 'Erreur serveur' }
  }
}

export async function getUserSubscription() {
  try {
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
      return { error: 'Utilisateur non connecté' }
    }

    // Récupérer l'abonnement depuis Stripe ou la base de données
    const { data: subscription, error: subError } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .single()

    if (subError && subError.code !== 'PGRST116') {
      return { error: 'Erreur lors de la récupération de l\'abonnement' }
    }

    return { 
      subscription: subscription || null,
      isPremium: !!subscription
    }
  } catch (error) {
    console.error('Error getting user subscription:', error)
    return { error: 'Erreur serveur' }
  }
}

export async function cancelSubscription() {
  try {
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
      return { error: 'Utilisateur non connecté' }
    }

    // Mettre à jour le statut de l'abonnement
    const { error: updateError } = await supabase
      .from('subscriptions')
      .update({ 
        status: 'canceled',
        canceled_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('user_id', user.id)
      .eq('status', 'active')

    if (updateError) {
      return { error: 'Erreur lors de l\'annulation de l\'abonnement' }
    }

    return { success: true }
  } catch (error) {
    console.error('Error canceling subscription:', error)
    return { error: 'Erreur serveur' }
  }
}
