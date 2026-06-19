// src/pages/RewardsPage.jsx
import React from "react";
import RewardsCard from "../../components/RewardsCard";

export default function RewardsPage() {
  const rewards = [
    {
      id: 1,
      title: "Heritage Guardian",
      description: "Protect India's cultural treasures by visiting UNESCO sites.",
      progress: 7,
      goal: 10,
      unit: "sites visited",
      badge: "🪔"
    },
    {
      id: 2,
      title: "Mountain Conqueror",
      description: "Scale India's most breathtaking peaks.",
      progress: 3,
      goal: 5,
      unit: "treks completed",
      badge: "⛰️"
    },
    {
      id: 3,
      title: "Earth Protector",
      description: "Champion sustainable travel and eco-friendly practices.",
      progress: 1,
      goal: 1,
      unit: "mission",
      badge: "🌿"
    },
    {
      id: 4,
      title: "Festival Explorer",
      description: "Celebrate India's vibrant festivals.",
      progress: 2,
      goal: 5,
      unit: "festivals",
      badge: "🎭"
    }
  ];

  return (
    <main
      style={{
        marginTop: "7px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #434343, #000000)",
        padding: "50px 0",
      }}
    >
      <div
        className="container my-5 p-4 rounded-4 shadow-lg"
        style={{ background: "rgba(255,255,255,0.9)" }}
      >
        <h2 className="mb-4 text-center fw-bold text-dark">🎮 Adventure Rewards</h2>
        <p className="text-center mb-5 text-muted">
          Transform every journey into an epic quest! Collect mystical badges,
          unlock hidden achievements, and earn magical rewards as you explore
          India with <span className="fw-bold text-primary">YatraVerse</span>.
        </p>
        {rewards.map((reward) => (
          <RewardsCard key={reward.id} reward={reward} />
        ))}
      </div>
    </main>
  );
}
