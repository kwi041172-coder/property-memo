import Button from './Button.jsx'
import Input from './Input.jsx'
import { FILTER_ALL, STATUS_OPTIONS } from '../lib/constants.js'

function ItemFilter({
  status,
  keyword,
  counts,
  onStatusChange,
  onKeywordChange,
}) {
  const tabs = [FILTER_ALL, ...STATUS_OPTIONS]

  return (
    <div className="filter-box">
      <div className="button-row">
        {tabs.map((tab) => (
          <Button
            key={tab}
            variant={status === tab ? 'primary' : 'secondary'}
            onClick={() => onStatusChange(tab)}
          >
            {tab} ({counts[tab] ?? 0})
          </Button>
        ))}
      </div>

      <Input
        label="검색"
        name="keyword"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="매물명 또는 메모 내용으로 검색"
      />
    </div>
  )
}

export default ItemFilter