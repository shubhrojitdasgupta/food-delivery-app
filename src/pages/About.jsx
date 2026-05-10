import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">

      {/* Banner Section */}
      <section className="about-banner">
        <h1>About FoodieExpress</h1>
        <p>
          Delivering happiness with delicious food at your doorstep.
        </p>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>

          <p>
            FoodieExpress is a modern food delivery platform that connects
            hungry customers with their favorite restaurants quickly and
            easily.
          </p>

          <p>
            Our mission is to provide fast delivery, quality food, and an
            amazing customer experience. From biriyani to pizza, burgers to
            desserts — we bring everything to your home with just a few clicks.
          </p>
        </div>
        
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>⚡ Fast Delivery</h3>
            <p>Get your food delivered within minutes.</p>
          </div>

          <div className="feature-card">
            <h3>🍔 Fresh Food</h3>
            <p>We partner with top-rated restaurants.</p>
          </div>

          <div className="feature-card">
            <h3>💳 Easy Payment</h3>
            <p>Secure and simple online payment options.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;