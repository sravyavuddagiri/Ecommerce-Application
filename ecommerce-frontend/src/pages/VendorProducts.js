import axios from "axios";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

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

  const [uploading, setUploading] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const token = localStorage.getItem("token");
    setUploading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/vendor/products/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
          },
        }
      );

      setNewProduct((prev) => ({ ...prev, imageUrl: res.data.imageUrl }));
      alert("Image uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("Error uploading image: " + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/vendor/products/my-products`,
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
        `${API_BASE_URL}/api/vendor/products`,
        newProduct,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      alert("Product Added!");

      setShowForm(false);

      setNewProduct({
        name: "",
        description: "",
        price: "",
        stock: "",
        imageUrl: "",
      });

      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Error adding product: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `${API_BASE_URL}/api/vendor/products/${id}`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      alert("Product Deleted!");

      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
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

          <div style={{ margin: "15px 0", textAlign: "center" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", fontSize: "14px", color: "#333" }}>
              Upload Product Image:
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                backgroundColor: "#fff",
                cursor: "pointer",
                maxWidth: "250px"
              }}
            />
            {uploading && <p style={{ fontSize: "12px", color: "#0066cc", margin: "5px 0" }}>Uploading image, please wait...</p>}
            {newProduct.imageUrl && (
              <div style={{ marginTop: "10px" }}>
                <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "green" }}>✔ Uploaded Preview:</p>
                <img
                  src={newProduct.imageUrl}
                  alt="Uploaded Preview"
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    border: "2px solid #4CAF50"
                  }}
                />
              </div>
            )}
          </div>

          <br /><br />
          <button onClick={handleAddProduct}>Submit</button>
        </div>
      )}

      {products.length === 0 ? (
        <p>No products found</p>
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
            <p>Price: {p.price}</p>
            <p>Stock: {p.stock}</p>

            {/* ✅ DELETE BUTTON */}
            <button onClick={() => handleDelete(p.productId)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default VendorProducts;