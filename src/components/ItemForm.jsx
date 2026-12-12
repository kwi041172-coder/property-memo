import { useState } from 'react'
import { Link } from 'react-router'
import Alert from './Alert.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import Input from './Input.jsx'
import ItemDetail from './ItemDetail.jsx'
import Select from './Select.jsx'
import TextArea from './TextArea.jsx'
import { CONTENT_MAX_LENGTH, STATUS_OPTIONS } from '../lib/constants.js'
import { validateItem } from '../lib/validateItem.js'

const EMPTY_VALUES = { title: '', content: '', status: '상담중' }

function ItemForm({
  initialValues = EMPTY_VALUES,
  onSubmit,
  submitting = false,
  submitError = '',
  submitLabel = '저장',
  cancelTo = '/items',
  createdAt,
}) {
  const [values, setValues] = useState(initialValues)
  const [showErrors, setShowErrors] = useState(false)

  const errors = validateItem(values)
  const hasErrors = Object.keys(errors).length > 0

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    setShowErrors(true)
    if (hasErrors) return

    await onSubmit({
      title: values.title.trim(),
      content: values.content.trim(),
      status: values.status,
    })
  }

  const previewItem = {
    title: values.title.trim() || '(매물명을 입력하세요)',
    content: values.content || '(메모 내용을 입력하세요)',
    status: values.status,
    created_at: createdAt ?? new Date().toISOString(),
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Card>
        <Input
          label="매물명 (필수)"
          name="title"
          value={values.title}
          onChange={handleChange}
          error={showErrors ? errors.title : ''}
          placeholder="예: 래미안 아파트 84㎡ 전세"
        />
        <Select
          label="상태"
          name="status"
          value={values.status}
          onChange={handleChange}
          options={STATUS_OPTIONS}
        />
        <TextArea
          label="메모 내용 (필수)"
          name="content"
          value={values.content}
          onChange={handleChange}
          error={showErrors ? errors.content : ''}
          placeholder="상담 내용, 조건, 연락처 메모 등을 적어 두세요."
        />
        <p className="field-hint">
          {values.content.length} / {CONTENT_MAX_LENGTH}자
        </p>

        {submitError && <Alert type="error" message={submitError} />}

        <div className="button-row form-actions">
          <Button type="submit" loading={submitting}>
            {submitLabel}
          </Button>
          <Link to={cancelTo} className="btn btn-secondary btn-link">
            취소
          </Link>
        </div>
      </Card>

      <h3 className="preview-title">미리보기</h3>
      <ItemDetail item={previewItem} />
    </form>
  )
}

export default ItemForm