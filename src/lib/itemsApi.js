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

export async function updateItem(id, { title, content, status }) {
  const { data, error } = await supabase
    .from('items')
    .update({ title, content, status })
    .eq('id', id)
    .select()
    .maybeSingle()

  if (error) {
    throw error
  }

  if (!data) {
    throw new Error('수정할 데이터를 찾지 못했습니다. (삭제되었거나 권한이 없음)')
  }

  return data
}

export async function deleteItem(id) {
  const { data, error } = await supabase
    .from('items')
    .delete()
    .eq('id', id)
    .select()

  if (error) {
    throw error
  }

  if (!data || data.length === 0) {
    throw new Error('삭제할 데이터를 찾지 못했습니다. (이미 삭제되었거나 권한이 없음)')
  }
}