import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

function useItemDetail(id) {
  const [result, setResult] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const isValidId = /^\d+$/.test(id)
  const requestKey = `${id}-${reloadKey}`
  const isCurrent = result !== null && result.requestKey === requestKey

  const loading = isValidId && !isCurrent
  const item = isValidId && isCurrent ? result.item : null
  const error =
    isValidId && isCurrent && result.failed
      ? '요청에 실패했습니다. 다시 시도하세요.'
      : ''

  useEffect(() => {
    if (!isValidId) return

    let ignore = false

    async function fetchItem() {
      const { data, error: fetchError } = await supabase
        .from('items')
        .select('*')
        .eq('id', id)
        .maybeSingle()

      if (ignore) return

      if (fetchError) {
        console.error(fetchError)
        setResult({ requestKey, item: null, failed: true })
        return
      }

      setResult({ requestKey, item: data, failed: false })
    }

    fetchItem()

    return () => {
      ignore = true
    }
  }, [id, isValidId, requestKey])

  function refetch() {
    setReloadKey((key) => key + 1)
  }

  return { item, loading, error, refetch }
}

export default useItemDetail