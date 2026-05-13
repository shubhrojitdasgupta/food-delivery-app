import React from "react";
import "./Product.css";

function Product() {
  const products = [
    {
      id: 1,
      title: "Chicken Biryani",
      category: "Mughlai",
      price: "₹299",
      description:
        "Authentic Kolkata style chicken biryani with potato and egg.",
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 2,
      title: "Mutton Korma",
      category: "Mughlai",
      price: "₹399",
      description:
        "Rich and creamy Mughlai mutton curry cooked with spices.",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 3,
      title: "Butter Naan",
      category: "Mughlai",
      price: "₹80",
      description:
        "Soft and buttery naan freshly prepared in tandoor.",
      image:
        "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 4,
      title: "Italian Pizza",
      category: "Italian",
      price: "₹499",
      description:
        "Wood-fired pizza topped with mozzarella cheese and olives.",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 5,
      title: "White Sauce Pasta",
      category: "Italian",
      price: "₹249",
      description:
        "Creamy white sauce pasta with fresh vegetables.",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 6,
      title: "Chocolate Cake",
      category: "Dessert",
      price: "₹199",
      description:
        "Soft chocolate cake topped with chocolate syrup.",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 7,
      title: "Ice Cream Sundae",
      category: "Dessert",
      price: "₹149",
      description:
        "Vanilla ice cream with chocolate sauce and nuts.",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1170&auto=format&fit=crop",
    },

    {
      id: 8,
      title: "Gulab Jamun",
      category: "Dessert",
      price: "₹99",
      description:
        "Soft and juicy gulab jamuns served warm.",
      image:
        "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?q=80&w=1170&auto=format&fit=crop",
    },
  ];

  return (
    <div className="product-page">
      <h1 className="product-heading">Our Delicious Menu</h1>

      <div className="product-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="product-content">
              <h2>{item.title}</h2>

              <h4>{item.category}</h4>

              <p>{item.description}</p>

              <h3>{item.price}</h3>

              <button>Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
 