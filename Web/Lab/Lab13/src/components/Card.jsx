// Lab Task 3: Card accepts a title prop (default 'Untitled') and renders
// whatever is passed to it as children.
function Card({ title = 'Untitled', children }) {
  return (
    <section className="card generic-card">
      <h3 className="card-title">{title}</h3>
      <div className="card-body">{children}</div>
    </section>
  );
}

export default Card;
