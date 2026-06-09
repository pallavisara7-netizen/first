function ProductCard({ product, addToCart }) {
  return (
    <div className="card">

      <img
  src={
    product.category === "Mobile"
      ? "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
      : product.category === "Electronics"
      ? "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
      : product.category === "Wearable"
      ? "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
      : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  }
  alt={product.name}
/>

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h4>₹{product.price}</h4>

      <button
        onClick={() => addToCart(product)}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;