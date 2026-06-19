// src/pages/FestivalsPage.jsx
import React from "react";
import FestivalCard from "../../components/FestivalCard";

export default function FestivalsPage() {
  const festivals = [
    {
      id: 1,
      name: "Diwali",
      location: "All over India",
      date: "November 12, 2025",
      image:
        "https://i.pinimg.com/1200x/ed/9c/3c/ed9c3c383b6bf587fcb4cb5c0af7cff7.jpg",
      description:
        "Festival of Lights celebrated with diyas, sweets, and fireworks.",
    },
    {
      id: 2,
      name: "Holi",
      location: "Mathura & Vrindavan, Uttar Pradesh",
      date: "March 14, 2025",
      image:
        "https://i.pinimg.com/1200x/cb/bc/2e/cbbc2e31f6682b2289fb2e95f9ccd278.jpg",
      description:
        "Festival of Colors, celebrated with gulal, music, and joyous gatherings.",
    },
    {
      id: 3,
      name: "Durga Puja",
      location: "Kolkata, West Bengal",
      date: "October 2, 2025",
      image:
        "https://i.pinimg.com/1200x/8b/e4/22/8be4227283f3f2ad4cbd861cc8c1d697.jpg",
      description:
        "A grand celebration with pandals, cultural programs, and rituals.",
    },
  ];

  return (
    <main
      style={{
        marginTop: "7px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #434343, #000000)",
        backgroundAttachment: "fixed",
        padding: "50px 0",
      }}
    >
      <div
        className="container my-5 p-4 rounded-4 shadow-lg"
        style={{ background: "rgba(255,255,255,0.85)" }}
      >
        <h2 className="text-center fw-bold mb-3 text-dark">
          ✨ Festival Time Machine
        </h2>
        <p className="text-center text-muted mb-5">
          Explore India's rich cultural festivals and plan your perfect trip with{" "}
          <span className="fw-bold text-primary">YatraVerse</span>.
        </p>

        <div className="row">
          {festivals.map((festival) => (
            <div key={festival.id} className="col-md-4 mb-4">
              <FestivalCard festival={festival} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
