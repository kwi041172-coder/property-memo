import { useState } from 'react'
import Button from './Button.jsx'

function ConfirmDelete({
  onConfirm,
  deleting = false,
  label = '삭제',
  message = '정말 삭제하시겠습니까? 삭제한 메모는 되돌릴 수 없습니다.',
}) {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <Button variant="danger" onClick={() => setOpen(true)}>
        {label}
      </Button>
    )
  }

  return (
    <div className="confirm-box" role="alertdialog">
      <p className="confirm-message">{message}</p>
      <div className="button-row">
        <Button variant="danger" loading={deleting} onClick={onConfirm}>
          삭제 확인
        </Button>
        <Button
          variant="secondary"
          disabled={deleting}
          onClick={() => setOpen(false)}
        >
          취소
        </Button>
      </div>
    </div>
  )
}

export default ConfirmDelete