import { Link } from 'react-router'
import Card from './Card.jsx'
import StatusBadge from './StatusBadge.jsx'

function ItemCard({ item }) {
  const preview =
    item.content.length > 60 ? `${item.content.slice(0, 60)}…` : item.content
  const createdDate = new Date(item.created_at).toLocaleDateString('ko-KR')

  return (
    <Link to={`/items/${item.id}`} className="item-link">
      <Card title={item.title}>
        <StatusBadge status={item.status} />
        <p className="item-content">{preview}</p>
        <p className="item-date">{createdDate}</p>
      </Card>
    </Link>
  )
}

export default ItemCard