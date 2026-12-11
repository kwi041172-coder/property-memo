import { Link, useParams } from 'react-router'

function ItemEditPage() {
  const { id } = useParams()

  return (
    <div>
      <h2>매물 수정</h2>
      <p>수정할 id 값: {id}</p>
      <Link to={`/items/${id}`}>상세로 돌아가기</Link>
    </div>
  )
}

export default ItemEditPage