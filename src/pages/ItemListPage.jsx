import { Link } from 'react-router'

function ItemListPage() {
  return (
    <div>
      <h2>매물 목록</h2>
      <p>(4단계 이후 여기에 실제 데이터가 표시됩니다.)</p>
      <ul>
        <li>
          <Link to="/items/1">임시 매물 1번 상세 보기</Link>
        </li>
        <li>
          <Link to="/items/2">임시 매물 2번 상세 보기</Link>
        </li>
        <li>
          <Link to="/items/new">새 메모 등록하기</Link>
        </li>
      </ul>
    </div>
  )
}

export default ItemListPage