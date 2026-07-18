import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";

function AdminDashboard() {
  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

  const token = localStorage.getItem("token");

  axios
    .get(`${API_BASE_URL}/api/admin/vendors`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setVendors(res.data);
    })
    .catch((err) => {
      console.log("Vendor Error:", err);
    });

  axios
    .get(`${API_BASE_URL}/api/admin/products`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setProducts(res.data);
    })
    .catch((err) => {
      console.log("Product Error:", err);
    });

}, []);

  const approveVendor = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `${API_BASE_URL}/api/admin/vendors/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vendor Approved");
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error approving vendor: " + (error.response?.data?.message || error.message));
    }
  };

  const rejectVendor = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `${API_BASE_URL}/api/admin/vendors/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vendor Rejected");
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error rejecting vendor: " + (error.response?.data?.message || error.message));
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ color: "#2c3e50" }}>Admin Dashboard</h1>

        <button
          onClick={logout}
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Vendors</h3>
          <h1>{vendors.length}</h1>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Products</h3>
          <h1>{products.length}</h1>
        </div>
      </div>

      {/* Vendors Section */}
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>All Vendors</h2>

        {vendors.length === 0 ? (
          <p>No Vendors Found</p>
        ) : (
          vendors.map((vendor) => (
            <div
              key={vendor.vendorId}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                marginTop: "15px",
              }}
            >
              <h3>{vendor.shopName || "No Shop Name"}</h3>

              <p>
                <strong>Owner Name:</strong> {vendor.user?.name || "N/A"}
              </p>

              <p>
                <strong>Email:</strong> {vendor.user?.email || "N/A"}
              </p>

              <p>
                <strong>Status:</strong> {vendor.approvalStatus}
              </p>

              <button
                onClick={() => approveVendor(vendor.vendorId)}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Approve
              </button>

              <button
                onClick={() => rejectVendor(vendor.vendorId)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Reject
              </button>
            </div>
          ))
        )}
      </div>

      {/* Products Section */}
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>All Products</h2>

        {products.length === 0 ? (
          <p>No Products Found</p>
        ) : (
          products.map((product) => (
            <div
              key={product.productId}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                marginTop: "15px",
              }}
            >
              <h3>{product.name}</h3>

              <p>
                <strong>Price:</strong> ₹{product.price}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;