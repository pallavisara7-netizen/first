import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8082/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart!");
  };

  return (
    <div className="home">

      {/* Categories */}
      <div className="categories">
        <div>📱 Mobiles</div>
        <div>👕 Fashion</div>
        <div>💻 Electronics</div>
        <div>🏠 Home</div>
        <div>📺 Appliances</div>
        <div>✈️ Travel</div>
        <div>💄 Beauty</div>
        <div>🛒 Grocery</div>
      </div>

      {/* Banner */}
      <div className="banner">
        🔥 Big Billion Days Sale - Up To 80% OFF 🔥
      </div>

      {/* Products */}
      <div className="products">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <h2>No Products Available</h2>
        )}
      </div>

    </div>
  );
}

export default Home;