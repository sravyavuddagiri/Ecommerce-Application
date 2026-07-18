import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";

function Register() {
  const navigate = useNavigate();
  const role = localStorage.getItem("selectedRole");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Vendor extra fields
  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");

  const handleRegister = async () => {
    try {
      const payload = {
        name,
        email,
        password,
        role,
      };

      // If vendor add extra fields
      if (role === "VENDOR") {
        payload.shopName = shopName;
        payload.shopAddress = shopAddress;
        payload.gstNumber = gstNumber;
      }

      await axios.post(`${API_BASE_URL}/api/users/register`, payload);

      alert("Registration Successful!");
      navigate("/login");

    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Register as {role}</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      {/* 👇 Only show for Vendor */}
      {role === "VENDOR" && (
        <>
          <input
            type="text"
            placeholder="Shop Name"
            onChange={(e) => setShopName(e.target.value)}
          /><br /><br />

          <input
            type="text"
            placeholder="Shop Address"
            onChange={(e) => setShopAddress(e.target.value)}
          /><br /><br />

          <input
            type="text"
            placeholder="GST Number"
            onChange={(e) => setGstNumber(e.target.value)}
          /><br /><br />
        </>
      )}

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;