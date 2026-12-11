import ItemCard from './ItemCard.jsx'

function ItemList({ items }) {
  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default ItemList