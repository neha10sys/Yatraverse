import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ExperienceCard({ exp }) {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img
        variant="top"
        src={exp.image}
        alt={exp.title}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-2">{exp.title}</Card.Title>
        <Card.Text className="text-muted mb-3">{exp.location}</Card.Text>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <div className="fw-bold">₹{exp.price} / person</div>
          <Link to={`/booking?exp=${exp._id}`}>
            <Button variant="primary" size="sm">
              Book
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}
