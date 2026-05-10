import React, { useState } from "react";
import "./Query.css";

function Query() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your query has been submitted!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="query-page">

      {/* Header */}
      <div className="query-header">
        <h1>Contact Us</h1>
        <p>Have any questions about your order? Ask us here.</p>
      </div>

      {/* Form */}
      <div className="query-container">
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write Your Query..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Submit Query</button>

        </form>
      </div>

    </div>
  );
}

export default Query;