import { useState } from 'react'
import Alert from '../components/Alert.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Input from '../components/Input.jsx'
import ItemList from '../components/ItemList.jsx'
import Loading from '../components/Loading.jsx'
import TextArea from '../components/TextArea.jsx'

const SAMPLE_ITEMS = [
  {
    id: 1,
    title: '래미안 아파트 84㎡ 전세',
    content: '남향, 올 수리 완료. 집주인 직접 거래 희망. 입주 가능일은 다음 달 초.',
    status: '상담중',
    created_at: '2026-12-01T09:00:00',
  },
  {
    id: 2,
    title: '역삼동 오피스텔 월세',
    content: '보증금 1천만원 / 월 80만원. 역세권, 풀옵션.',
    status: '계약완료',
    created_at: '2026-11-28T14:30:00',
  },
  {
    id: 3,
    title: '교외 단독주택 매매',
    content: '대지 200평, 주택 40평. 가격 조정 여지 있음. 소유주와 재협의 필요.',
    status: '보류',
    created_at: '2026-11-20T11:15:00',
  },
]

function ComponentPreviewPage() {
  const [view, setView] = useState('list')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const titleError = title.trim() === '' ? '매물명을 입력하세요.' : ''

  function handleSaveDemo() {
    setSaving(true)
    setSaved(false)
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
    }, 1500)
  }

  return (
    <div>
      <h2>컴포넌트 미리보기 (임시)</h2>

      <Card title="1. 목록 화면의 상태 전환">
        <div className="button-row">
          <Button variant="secondary" onClick={() => setView('list')}>
            목록
          </Button>
          <Button variant="secondary" onClick={() => setView('loading')}>
            로딩
          </Button>
          <Button variant="secondary" onClick={() => setView('error')}>
            에러
          </Button>
          <Button variant="secondary" onClick={() => setView('empty')}>
            빈 상태
          </Button>
        </div>
      </Card>

      {view === 'list' && <ItemList items={SAMPLE_ITEMS} />}
      {view === 'loading' && <Loading />}
      {view === 'error' && <ErrorState onRetry={() => setView('list')} />}
      {view === 'empty' && <EmptyState />}

      <Card title="2. 입력 폼과 알림">
        <Input
          label="매물명"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          error={titleError}
          placeholder="예: 래미안 84㎡ 전세"
        />
        <TextArea
          label="메모 내용"
          name="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="상담 내용을 적어 두세요."
        />
        <p>입력한 글자 수: {content.length}</p>
        <Button
          loading={saving}
          disabled={titleError !== ''}
          onClick={handleSaveDemo}
        >
          저장 (연습)
        </Button>
        {saved && <Alert type="success" message="저장되었습니다." />}
      </Card>

      <Card title="3. 버튼 종류">
        <div className="button-row">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="danger">삭제</Button>
          <Button disabled>비활성</Button>
        </div>
        <Alert type="error" message="저장에 실패했습니다. 다시 시도하세요." />
      </Card>
    </div>
  )
}

export default ComponentPreviewPage