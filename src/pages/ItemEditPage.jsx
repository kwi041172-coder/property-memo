import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useItemDetail from '../hooks/useItemDetail.js'
import DataState from '../components/DataState.jsx'
import ItemForm from '../components/ItemForm.jsx'
import { updateItem } from '../lib/itemsApi.js'

function ItemEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { item, loading, error, refetch } = useItemDetail(id)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleUpdate(values) {
    setSubmitting(true)
    setSubmitError('')

    try {
      await updateItem(id, values)
      navigate(`/items/${id}`, {
        state: { flashMessage: '매물 메모가 수정되었습니다.' },
      })
    } catch (caughtError) {
      console.error(caughtError)
      setSubmitError('수정에 실패했습니다. 잠시 후 다시 시도하세요.')
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h2>매물 수정</h2>
      </div>

      <DataState
        loading={loading}
        error={error}
        isEmpty={!item}
        onRetry={refetch}
        loadingMessage="수정할 매물 메모를 불러오는 중입니다..."
        emptyMessage="수정할 매물 메모를 찾을 수 없습니다. 삭제되었거나 잘못된 주소일 수 있습니다."
        emptyAction={
          <Link to="/items" className="btn btn-secondary btn-link">
            목록으로 돌아가기
          </Link>
        }
      >
        {item && (
          <ItemForm
            key={item.id}
            initialValues={{
              title: item.title,
              content: item.content,
              status: item.status,
            }}
            createdAt={item.created_at}
            onSubmit={handleUpdate}
            submitting={submitting}
            submitError={submitError}
            submitLabel="저장하기"
            cancelTo={`/items/${id}`}
          />
        )}
      </DataState>
    </div>
  )
}

export default ItemEditPage