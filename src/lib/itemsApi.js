import { supabase } from './supabaseClient.js'

export async function createItem({ title, content, status }) {
  const { data, error } = await supabase
    .from('items')
    .insert({ title, content, status })
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}