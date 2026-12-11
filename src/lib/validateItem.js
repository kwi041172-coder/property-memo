import { TITLE_MAX_LENGTH, CONTENT_MAX_LENGTH } from './constants.js'

export function validateItem({ title, content }) {
  const errors = {}
  const trimmedTitle = title.trim()
  const trimmedContent = content.trim()

  if (trimmedTitle === '') {
    errors.title = '매물명을 입력하세요.'
  } else if (trimmedTitle.length > TITLE_MAX_LENGTH) {
    errors.title = `매물명은 ${TITLE_MAX_LENGTH}자 이내로 입력하세요.`
  }

  if (trimmedContent === '') {
    errors.content = '메모 내용을 입력하세요.'
  } else if (trimmedContent.length > CONTENT_MAX_LENGTH) {
    errors.content = `메모 내용은 ${CONTENT_MAX_LENGTH}자 이내로 입력하세요.`
  }

  return errors
}