import { Link } from 'react-router'
import useItems from '../hooks/useItems.js'
import useFlashMessage from '../hooks/useFlashMessage.js'
import Alert from '../components/Alert.jsx'
import DataState from '../components/DataState.jsx'
import ItemList from '../components/ItemList.jsx'

function ItemListPage() {
  const { items, loading, error, refetch } = useItems()
  const flashMessage = useFlashMessage()

  return (
    <div>
      <div className="page-header">
        <h2>
          매물 목록
          {!loading && !error && ` (${items.length}건)`}
        </h2>
        <Link to="/items/new" className="btn btn-primary btn-link">
          새 메모 등록
        </Link>
      </div>

      <Alert type="success" message={flashMessage} />

      <DataState
        loading={loading}
        error={error}
        isEmpty={items.length === 0}
        onRetry={refetch}
        loadingMessage="매물 메모를 불러오는 중입니다..."
        emptyMessage="표시할 데이터가 없습니다."
        emptyAction={
          <Link to="/items/new" className="btn btn-primary btn-link">
            첫 메모 등록하기
          </Link>
        }
      >
        <ItemList items={items} />
      </DataState>
    </div>
  )
}

export default ItemListPage