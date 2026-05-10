
  import React from "react";

function Products() {
  const products = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1701579231349-d7459c40919d?q=80&w=1170&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Burger Combo",
      price: "₹149",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1299&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Cheese Pizza",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1170&auto=format&fit=crop",
    },
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Our Delicious Foods 🍴
      </h1>

      <div
        style={{
          display: "flex",
          gap: "30px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              width: "300px",
              backgroundColor: "white",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h2>{item.name}</h2>
              <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                {item.price}
              </p>

              <button
                style={{
                  padding: "10px 20px",
                  backgroundColor: "orange",
                  border: "none",
                  borderRadius: "5px",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Products;