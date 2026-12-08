import ItemCard from '../components/ItemCard.jsx'

const items = [
  {
    id: 1,
    title: 'Desk lamp',
    description: 'LED, 3 brightness levels',
    price: '12.50',
    date_added: '2026-12-06T14:30:00Z',
  },
  {
    id: 2,
    title: 'Plant pot',
    description: 'Ceramic pot with a drainage tray',
    price: '8.00',
    date_added: '2026-12-07T10:00:00Z',
  },
  {
    id: 3,
    title: 'Laptop stand',
    description: 'Foldable aluminium stand',
    price: '19.90',
    date_added: '2026-12-08T09:15:00Z',
  },
]

export default function Shop() {
  return (
    <section>
      <h2>Shop</h2>
      <div className="card-grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
