import { Link, useParams } from 'react-router'
import useItemDetail from '../hooks/useItemDetail.js'
import useFlashMessage from '../hooks/useFlashMessage.js'
import Alert from '../components/Alert.jsx'
import DataState from '../components/DataState.jsx'
import ItemDetail from '../components/ItemDetail.jsx'

function ItemDetailPage() {
  const { id } = useParams()
  const { item, loading, error, refetch } = useItemDetail(id)
  const flashMessage = useFlashMessage()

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
      </DataState>
    </div>
  )
}

export default ItemDetailPage