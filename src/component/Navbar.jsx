import React from "react";
import { Link } from "react-router-dom";
<Link to= "/dashboard">Dashboard</Link>


function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#ff6600",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <h2 style={{ color: "white", margin: 0 }}>
        FoodExpress 🍔
      </h2>

      {/* Navigation Links */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          
        }}
      >
        <Link
          to="/Home"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
        
        </Link>

        <Link
          to="/Products"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Products
        </Link>

        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          About
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Contact
        </Link>

          <Link
          to="/service"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Service
        </Link>

        <Link
          to="/query"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Query
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;