import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useItemDetail from '../hooks/useItemDetail.js'
import useFlashMessage from '../hooks/useFlashMessage.js'
import Alert from '../components/Alert.jsx'
import ConfirmDelete from '../components/ConfirmDelete.jsx'
import DataState from '../components/DataState.jsx'
import ItemDetail from '../components/ItemDetail.jsx'
import { deleteItem } from '../lib/itemsApi.js'

function ItemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { item, loading, error, refetch } = useItemDetail(id)
  const flashMessage = useFlashMessage()
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    setDeleting(true)
    setDeleteError('')

    try {
      await deleteItem(id)
      navigate('/items', {
        state: { flashMessage: '매물 메모가 삭제되었습니다.' },
      })
    } catch (caughtError) {
      console.error(caughtError)
      setDeleteError('삭제에 실패했습니다. 잠시 후 다시 시도하세요.')
      setDeleting(false)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h2>매물 상세</h2>
        <div className="button-row">
          <Link to="/items" className="btn btn-secondary btn-link">
            목록으로
          </Link>
          {item && (
            <Link to={`/items/${id}/edit`} className="btn btn-primary btn-link">
              수정
            </Link>
          )}
        </div>
      </div>

      <Alert type="success" message={flashMessage} />

      <DataState
        loading={loading}
        error={error}
        isEmpty={!item}
        onRetry={refetch}
        loadingMessage="매물 메모를 불러오는 중입니다..."
        emptyMessage="해당 매물 메모를 찾을 수 없습니다. 삭제되었거나 잘못된 주소일 수 있습니다."
        emptyAction={
          <Link to="/items" className="btn btn-secondary btn-link">
            목록으로 돌아가기
          </Link>
        }
      >
        <ItemDetail item={item} />

        <div className="danger-zone">
          {deleteError && <Alert type="error" message={deleteError} />}
          <ConfirmDelete deleting={deleting} onConfirm={handleDelete} />
        </div>
      </DataState>
    </div>
  )
}

export default ItemDetailPage