import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

function DbTestPage() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function fetchItems() {
      const { data, error } = await supabase.from('items').select('*')

      if (error) {
        setErrorMessage(error.message)
        setStatus('error')
        return
      }

      setItems(data)
      setStatus('success')
    }

    fetchItems()
  }, [])

  return (
    <div>
      <h2>Supabase 연결 테스트 (임시)</h2>

      {status === 'loading' && <p>불러오는 중...</p>}

      {status === 'error' && (
        <p>연결 실패: {errorMessage}</p>
      )}

      {status === 'success' && (
        <div>
          <p>연결 성공! 데이터 {items.length}건을 읽었습니다.</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                [{item.status}] {item.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default DbTestPage