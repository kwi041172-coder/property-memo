import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import useItems from '../hooks/useItems.js'
import useFlashMessage from '../hooks/useFlashMessage.js'
import Alert from '../components/Alert.jsx'
import Button from '../components/Button.jsx'
import DataState from '../components/DataState.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ItemFilter from '../components/ItemFilter.jsx'
import ItemList from '../components/ItemList.jsx'
import { FILTER_ALL, STATUS_OPTIONS } from '../lib/constants.js'

function ItemListPage() {
  const { items, loading, error, refetch } = useItems()
  const flashMessage = useFlashMessage()
  const [status, setStatus] = useState(FILTER_ALL)
  const [keyword, setKeyword] = useState('')

  const filteredItems = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase()

    return items.filter((item) => {
      const matchesStatus = status === FILTER_ALL || item.status === status
      const matchesKeyword =
        normalizedKeyword === '' ||
        item.title.toLowerCase().includes(normalizedKeyword) ||
        item.content.toLowerCase().includes(normalizedKeyword)

      return matchesStatus && matchesKeyword
    })
  }, [items, status, keyword])

  const counts = useMemo(() => {
    const result = { [FILTER_ALL]: items.length }
    STATUS_OPTIONS.forEach((option) => {
      result[option] = items.filter((item) => item.status === option).length
    })
    return result
  }, [items])

  function handleResetFilter() {
    setStatus(FILTER_ALL)
    setKeyword('')
  }

  return (
    <div>
      <div className="page-header">
        <h2>매물 목록</h2>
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
        <ItemFilter
          status={status}
          keyword={keyword}
          counts={counts}
          onStatusChange={setStatus}
          onKeywordChange={setKeyword}
        />

        <p className="result-summary">
          전체 {items.length}건 중 {filteredItems.length}건 표시
        </p>

        {filteredItems.length === 0 ? (
          <EmptyState message="조건에 맞는 매물 메모가 없습니다.">
            <Button variant="secondary" onClick={handleResetFilter}>
              조건 초기화
            </Button>
          </EmptyState>
        ) : (
          <ItemList items={filteredItems} />
        )}
      </DataState>
    </div>
  )
}

export default ItemListPage