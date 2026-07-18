import axios from "axios";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/buyer/cart`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🛒 My Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.cartId}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{item.product.name}</h3>

            <img
              src={item.product.imageUrl}
              alt={item.product.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
              }}
            />

            <p>Price: ₹{item.product.price}</p>
            <p>Quantity: {item.quantity}</p>

            <p>Total: ₹{item.product.price * item.quantity}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CartPage;