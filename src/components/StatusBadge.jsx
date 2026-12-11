const BADGE_CLASS = {
  상담중: 'badge-blue',
  계약완료: 'badge-green',
  보류: 'badge-gray',
}

function StatusBadge({ status }) {
  const colorClass = BADGE_CLASS[status] ?? 'badge-gray'

  return <span className={`badge ${colorClass}`}>{status}</span>
}

export default StatusBadge