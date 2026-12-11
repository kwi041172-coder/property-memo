import Loading from './Loading.jsx'
import ErrorState from './ErrorState.jsx'
import EmptyState from './EmptyState.jsx'

function DataState({
  loading,
  error,
  isEmpty,
  onRetry,
  loadingMessage,
  emptyMessage,
  emptyAction,
  children,
}) {
  if (loading) {
    return <Loading message={loadingMessage} />
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />
  }

  if (isEmpty) {
    return <EmptyState message={emptyMessage}>{emptyAction}</EmptyState>
  }

  return children
}

export default DataState