import React from "react";
import "./Card.css";

export const Card = () => {
  return (
    <div className="card-container">
      <img src="https://picsum.photos/200/300" alt="Card images" className="card-img" />
      <h1 className="card-title">Kholoud Card</h1>
      <p className="card-description">This is a simple card component.</p>
      <a href="cardPage" className="card-link">Learn More</a>
    </div>
  );
};