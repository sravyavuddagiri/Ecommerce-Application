import axios from "axios";
import { useEffect, useState } from "react";

function VendorProducts() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    imageUrl: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        "http://localhost:2030/api/vendor/products/my-products",
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  const handleAddProduct = async () => {
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:2030/api/vendor/products",
        newProduct, // ✅ NO vendorId
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      alert("Product Added!");

      setShowForm(false);

      // reset form
      setNewProduct({
        name: "",
        description: "",
        price: "",
        stock: "",
        imageUrl: "",
      });

      fetchProducts(); // refresh

    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>My Products</h2>

      <button onClick={() => setShowForm(!showForm)}>
        Add Product
      </button>

      {showForm && (
        <div style={{ margin: "20px" }}>
          <input
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />

          <input
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />

          <input
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
          />

          <input
            placeholder="Image URL"
            value={newProduct.imageUrl}
            onChange={(e) =>
              setNewProduct({ ...newProduct, imageUrl: e.target.value })
            }
          />

          <br /><br />
          <button onClick={handleAddProduct}>Submit</button>
        </div>
      )}

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((p) => (
          <div
            key={p.id}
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
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />

            <p>{p.description}</p>
            <p>Price: {p.price}</p>
            <p>Stock: {p.stock}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default VendorProducts;