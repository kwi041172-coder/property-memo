import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function fetchItems() {
      try {
        const { data, error: fetchError } = await supabase
          .from('items')
          .select('*')
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })

        if (ignore) return
        if (fetchError) throw fetchError

        setItems(data)
      } catch (caughtError) {
        if (ignore) return
        console.error(caughtError)
        setError('요청에 실패했습니다. 다시 시도하세요.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchItems()

    return () => {
      ignore = true
    }
  }, [reloadKey])

  function refetch() {
    setLoading(true)
    setError('')
    setReloadKey((key) => key + 1)
  }

  return { items, loading, error, refetch }
}

export default useItems