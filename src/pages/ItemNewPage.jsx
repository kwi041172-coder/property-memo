import { useState } from 'react'
import { useNavigate } from 'react-router'
import ItemForm from '../components/ItemForm.jsx'
import { createItem } from '../lib/itemsApi.js'

function ItemNewPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleCreate(values) {
    setSubmitting(true)
    setSubmitError('')

    try {
      const created = await createItem(values)
      navigate(`/items/${created.id}`, {
        state: { flashMessage: '매물 메모가 등록되었습니다.' },
      })
    } catch (error) {
      console.error(error)
      setSubmitError('저장에 실패했습니다. 잠시 후 다시 시도하세요.')
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h2>새 메모 등록</h2>
      </div>
      <ItemForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitError={submitError}
        submitLabel="등록하기"
      />
    </div>
  )
}

export default ItemNewPage