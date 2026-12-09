// Activity 2: reusable card that receives name, price and inStock as props.
function ProductCard({ name, price, inStock }) {
  return (
    <div className="card product-card">
      <h3>{name}</h3>
      <p>PKR {price}</p>
      <p className={inStock ? 'in-stock' : 'out-of-stock'}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </p>
    </div>
  );
}

export default ProductCard;
