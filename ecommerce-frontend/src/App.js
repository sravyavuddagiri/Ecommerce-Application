import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RoleSelection from "./pages/RoleSelection";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import Register from "./pages/Register";
import VendorProducts from "./pages/VendorProducts";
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
      </Routes>
    </Router>
  );
}

export default App;