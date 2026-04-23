import React from "react";
import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    localStorage.setItem("selectedRole", role);
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1>Who are you?</h1>

      <div style={styles.buttonContainer}>
        <button onClick={() => handleSelect("ADMIN")} style={styles.button}>
          👑 Admin
        </button>

        <button onClick={() => handleSelect("VENDOR")} style={styles.button}>
          🏪 Vendor
        </button>

        <button onClick={() => handleSelect("BUYER")} style={styles.button}>
          🛒 Buyer
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
  },
  button: {
    padding: "15px 30px",
    fontSize: "18px",
    cursor: "pointer",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
  },
};

export default RoleSelection;