export default function ItemCard({ item, children }) {
  return (
    <article className="card">
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <strong className="price">€{item.price}</strong>
      <p className="date">
        Added <time dateTime={item.date_added}>{new Date(item.date_added).toLocaleDateString()}</time>
      </p>
      {children}
    </article>
  )
}
