import { Link, useParams } from 'react-router'

function ItemDetailPage() {
  const { id } = useParams()

  return (
    <div>
      <h2>매물 상세</h2>
      <p>주소에서 읽은 id 값: {id}</p>
      <Link to={`/items/${id}/edit`}>수정하러 가기</Link>
    </div>
  )
}

export default ItemDetailPage