import React from "react";
import "./Service.css";

function Service() {
  const services = [
    {
      id: 1,
      title: "Fast Delivery",
      description: "Get your food delivered within 30 minutes.",
      image:
        "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=600",
    },
    {
      id: 2,
      title: "Fresh Food",
      description: "We provide fresh and hygienic meals every day.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
    },
    {
      id: 3,
      title: "24/7 Support",
      description: "Our customer support is available anytime.",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600",
    },
  ];

  return (
    <div className="service-page">
      <h1>Our Services</h1>

      <div className="service-container">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <img src={service.image} alt={service.title} />
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <button>Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Service;