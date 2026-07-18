import axios from "axios";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

function BuyerDashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/vendor/products/all`
      );

      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };
  const handleAddToCart = async (productId) => {
  const token = localStorage.getItem("token");

  try {
    await axios.post(
      `${API_BASE_URL}/api/buyer/cart/add/${productId}`,
      {},
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    );

    alert("Added to cart!");
  } catch (err) {
    console.error(err);
    alert("Error adding to cart");
  }
};

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛒 Welcome Buyer</h1>
      <button 
        onClick={() => window.location.href = "/cart"}
        style={{
        margin: "10px",
        padding: "10px",
        backgroundColor: "green",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}
      >
         🛒 View Cart
      </button>
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((p) => (
          <div
            key={p.productId}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{p.name}</h3>

            <img
              src={p.imageUrl}
              alt={p.name}
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
              }}
            />
          

            <p>{p.description}</p>
            <p>Price: ₹{p.price}</p>
            <p>Stock: {p.stock}</p>

            {/* Later we add Add to Cart button here */}
            <button onClick={() => handleAddToCart(p.productId)}>
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BuyerDashboard;