import Card from './Card.jsx'
import StatusBadge from './StatusBadge.jsx'

function ItemDetail({ item }) {
  const createdDate = new Date(item.created_at).toLocaleString('ko-KR')

  return (
    <Card>
      <div className="detail-head">
        <h3 className="detail-title">{item.title}</h3>
        <StatusBadge status={item.status} />
      </div>
      <p className="detail-content">{item.content}</p>
      <p className="item-date">등록일: {createdDate}</p>
    </Card>
  )
}

export default ItemDetail