function Cart() {

  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

  return (
    <div className="cart">

      <h2>My Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">

          <h3>{item.name}</h3>

          <p>₹{item.price}</p>

        </div>
      ))}
    </div>
  );
}

export default Cart;