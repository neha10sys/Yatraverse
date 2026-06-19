// src/pages/Home/SustainableTravel.jsx
import React from "react";
import SustainableTravelCard from "../../components/SustainableTravelCard";
import "bootstrap/dist/css/bootstrap.min.css";

function SustainableTravel() {
  const seasonalCards = [
    {
      img: "https://source.unsplash.com/400x300/?surf,beach",
      title: "Surfing in winter on the Basque Coast",
      subtitle: "Article",
      location: "Biarritz-Basque Country",
    },
    {
      img: "https://source.unsplash.com/400x300/?flowers,road",
      title: "The golden splendor of the mimosa road",
      subtitle: "Article",
      location: "Côte d'Azur - French Riviera",
    },
    {
      img: "https://source.unsplash.com/400x300/?nature,provence",
      title: "Eight winter adventures in Provence",
      subtitle: "Hors-saison",
      location: "Provence",
    },
    {
      img: "https://source.unsplash.com/400x300/?sea,yacht",
      title: "How to forget winter in 7 steps... in Corsica",
      subtitle: "Article",
      location: "Corsica",
    },
  ];

  const sustainableCards = [
    {
      img: "https://source.unsplash.com/400x300/?vegetables,market",
      title: "6 sustainable travel tips for foodies in India",
      subtitle: "Taste",
      ecoLabel: "Ecolabel",
    },
    {
      img: "https://source.unsplash.com/400x300/?chef,cooking",
      title: "Chefs cooking sustainably",
      ecoLabel: "Ecolabel",
    },
    {
      img: "https://source.unsplash.com/400x300/?provence,city",
      title: "Top 5 favorite places",
      subtitle: "Article",
      location: "Provence",
      ecoLabel: "Ecolabel",
    },
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        paddingTop: "100px",
        paddingBottom: "80px",
        background: "linear-gradient(135deg, #434343, #000000)",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Seasonal Section */}
      <div className="container my-5">
        <h2 className="section-title text-center fw-bold mb-4" style={{ color: "#fff" }}>
          Travel by Season
        </h2>
        <div className="text-center mb-4">
          {["Winter", "Spring", "Summer", "Fall"].map((season, idx) => (
            <button
              key={idx}
              className={`btn ${season === "Winter" ? "btn-warning" : "btn-light"} season-btn rounded-pill mx-1`}
            >
              {season}
            </button>
          ))}
        </div>
        <div className="row g-4">
          {seasonalCards.map((card, idx) => (
            <div className="col-md-3" key={idx}>
              <SustainableTravelCard card={card} />
            </div>
          ))}
        </div>
      </div>

      {/* Sustainable Travel Section */}
      <div className="container my-5">
        <h2 className="section-title text-center fw-bold mb-4" style={{ color: "#fff" }}>
          Sustainable travel in India is easy
        </h2>
        <div className="text-center mb-4">
          {["Local and seasonal food (3)", "Engage in soft activities (4)", "Eco-friendly sleeping (3)"].map((label, idx) => (
            <button
              key={idx}
              className={`btn ${idx === 0 ? "btn-success" : "btn-outline-success"} season-btn rounded-pill mx-1`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="row g-4">
          {sustainableCards.map((card, idx) => (
            <div className="col-md-4" key={idx}>
              <SustainableTravelCard card={card} />
            </div>
          ))}
        </div>
      </div>

      {/* Practical Information */}
      <div className="container my-5">
        <h2 className="section-title text-center fw-bold mb-4" style={{ color: "#fff" }}>
          Practical Information
        </h2>
        <div
          className="practical-info p-4"
          style={{ backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }}
        >
          <p>🚴 Discovering France by bike: instructions for use</p>
          <p>🚗 Getting around by car: where to find petrol or recharge your electric vehicle?</p>
          <p>🌱 Labels to know for sustainable travel</p>
          <p>🚆 France’s greenest cities with the train</p>
        </div>
        <div className="text-center mt-3">
          <a
            href="/#"
            className="btn btn-outline-light rounded-pill px-4 py-2"
            onClick={(e) => {
              e.preventDefault();
              alert("Page coming soon!");
            }}
          >
            Read more ⬇
          </a>
        </div>
      </div>
    </section>
  );
}

export default SustainableTravel;
