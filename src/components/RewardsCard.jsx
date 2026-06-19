// src/components/RewardsCard.jsx
import React from "react";
import { Card, ProgressBar, Button } from "react-bootstrap";

export default function RewardsCard({ reward }) {
  const progressPercent = Math.min(
    (reward.progress / reward.goal) * 100,
    100
  );

  return (
    <Card className="mb-4 shadow-lg border-0 rounded-4">
      <Card.Body className="d-flex align-items-center">
        {/* Badge Section */}
        <div
          className="me-3 d-flex justify-content-center align-items-center"
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #f9d423, #ff4e50)",
            fontSize: "2rem",
          }}
        >
          {reward.badge}
        </div>

        {/* Reward Details */}
        <div className="flex-grow-1">
          <h5 className="fw-bold mb-1">{reward.title}</h5>
          <p className="text-muted mb-2 small">{reward.description}</p>

          {/* Progress Bar */}
          <ProgressBar
            now={progressPercent}
            label={`${reward.progress}/${reward.goal} ${reward.unit}`}
            variant={progressPercent === 100 ? "success" : "info"}
            style={{ height: "20px", fontSize: "0.8rem" }}
            className="mb-2"
          />

          {/* Claim Button */}
          <Button
            size="sm"
            variant={progressPercent === 100 ? "success" : "outline-primary"}
            disabled={progressPercent < 100}
          >
            {progressPercent === 100 ? "🎉 Claim Reward" : "In Progress"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
