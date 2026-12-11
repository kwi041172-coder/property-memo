import { Link } from 'react-router'

function HomePage() {
  return (
    <div>
      <h2>홈</h2>
      <p>매물 메모를 등록하고 관리하는 서비스입니다.</p>
      <Link to="/items">매물 목록 보러가기</Link>
    </div>
  )
}

export default HomePage