export default function ItemCard({ item, children }) {
  return (
    <article className="card">
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <p>€{item.price}</p>
      <p>
        Added <time dateTime={item.date_added}>{new Date(item.date_added).toLocaleDateString()}</time>
      </p>
      {children}
    </article>
  )
}
