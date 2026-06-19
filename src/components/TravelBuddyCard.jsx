// src/components/TravelBuddyCard.jsx
import React from "react";
import { Card, Button } from "react-bootstrap";

export default function TravelBuddyCard({ buddy }) {
  return (
    <Card className="shadow-lg border-0 rounded-4 my-4 hover-shadow">
      <Card.Body className="d-flex align-items-center">
        {/* Avatar Circle */}
        <div
          className="me-3 d-flex justify-content-center align-items-center"
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #43cea2, #185a9d)",
            color: "white",
            fontSize: "1.8rem",
            fontWeight: "bold",
          }}
        >
          {buddy.name.charAt(0)}
        </div>

        {/* Details */}
        <div className="flex-grow-1">
          <h5 className="fw-bold mb-1">{buddy.name}</h5>
          <p className="text-muted small mb-1">{buddy.tagline}</p>
          <p className="mb-2">
            <strong>Next Trip:</strong> {buddy.nextTrip}
          </p>
          <Button variant="primary" size="sm">
            🤝 Connect & Adventure
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
