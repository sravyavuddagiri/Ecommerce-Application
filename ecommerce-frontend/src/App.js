import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RoleSelection from "./pages/RoleSelection";
import Login from "./pages/Login";
import BuyerDashboard from "./pages/BuyerDashboard";
import Register from "./pages/Register";
import VendorProducts from "./pages/VendorProducts";
import CartPage from "./pages/CartPage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
       <Route path="/vendor/products" element={<VendorProducts />} />
       <Route path="/buyer" element={<BuyerDashboard />} />
       <Route path="/register" element={<Register />} />
       <Route path="/cart" element={<CartPage />} />
       <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;