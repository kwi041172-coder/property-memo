import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div>
      <h2>페이지를 찾을 수 없습니다</h2>
      <p>주소가 잘못되었거나 삭제된 페이지입니다.</p>
      <Link to="/">홈으로 돌아가기</Link>
    </div>
  )
}

export default NotFoundPage