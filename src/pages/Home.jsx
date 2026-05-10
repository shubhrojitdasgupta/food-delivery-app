import React from "react";
import "./Home.css";

function Home() {
  
    const foods = [
  {
    id: 1,
    name: "Chicken Kebab",
    price: "₹249",
    image:   
  "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Seekh Kebab",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Tandoori Kebab",
    price: "₹349",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1170&auto=format&fit=crop",
  },
];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="text-white">Welcome to FoodieExpress</h1>
          <p>Delicious food delivered to your doorstep</p>
          <button>Order Now</button>
        </div>
      </section>

      {/* Food Section */}
      <section className="food-section">
        <h2>Popular Dishes</h2>

        <div className="food-container">
          {foods.map((food) => (
            <div className="food-card" key={food.id}>
              <img src={food.image} alt={food.name} />
              <h3>{food.name}</h3>
              <p>{food.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;