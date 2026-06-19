// src/components/SustainableTravelCard.jsx
import React from "react";

export default function SustainableTravelCard({ card }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={card.img}
        alt={card.title}
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover", borderRadius: "10px" }}
      />
      {card.ecoLabel && (
        <span
          className="eco-badge"
          style={{
            position: "absolute",
            bottom: "10px",
            left: "10px",
            background: "#DDEB9D",
            color: "#000",
            fontSize: "14px",
            padding: "3px 10px",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          🌱 {card.ecoLabel}
        </span>
      )}
      <div className="card-body">
        {card.subtitle && <h6 className="text-muted">{card.subtitle}</h6>}
        <h5 className="card-title">{card.title}</h5>
        {card.location && <p className="text-primary">{card.location}</p>}
      </div>
    </div>
  );
}
