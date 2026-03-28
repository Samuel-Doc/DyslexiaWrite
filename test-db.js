// Script de test pour vérifier la connexion Supabase
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://iqhiphmnswynqyyckctp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxaGlwaG1uc3d5bnF5eWNrY3RwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MDg4MzIsImV4cCI6MjA5MDE4NDgzMn0._FJpFlQ5M8_kQvdm0RUob9UpjfPftObthunh1IckmLE'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('🔍 Testing Supabase connection...')
  
  try {
    // Test 1: Vérifier si la table documents existe
    console.log('📋 Checking if documents table exists...')
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .limit(1)
    
    if (error) {
      console.error('❌ Error accessing documents table:', error)
      
      // Si la table n'existe pas, essayer de la créer
      if (error.message.includes('does not exist') || error.message.includes('relation')) {
        console.log('🔧 Creating documents table...')
        
        const { error: createError } = await supabase.rpc('create_documents_table')
        
        if (createError) {
          console.error('❌ Error creating table:', createError)
        } else {
          console.log('✅ Documents table created successfully')
        }
      }
    } else {
      console.log('✅ Documents table exists')
      console.log('📄 Sample data:', data)
    }
    
    // Test 2: Vérifier les RLS policies
    console.log('🔒 Checking RLS policies...')
    const { data: policies, error: policyError } = await supabase
      .from('pgs_policies')
      .select('*')
      .eq('tablename', 'documents')
    
    if (policyError) {
      console.error('❌ Error checking policies:', policyError)
    } else {
      console.log('✅ RLS policies found:', policies?.length || 0)
    }
    
  } catch (error) {
    console.error('❌ Connection test failed:', error)
  }
}

testConnection()
