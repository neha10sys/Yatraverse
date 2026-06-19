// src/components/FestivalCard.jsx
import React from 'react';
import { Card } from 'react-bootstrap';

export default function FestivalCard({ festival }) {
  return (
    <Card className="shadow-sm my-4">
      <Card.Img
        variant="top"
        src={festival.image}
        alt={festival.name}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title className="mb-2">{festival.name}</Card.Title>
        <Card.Text><b>Location:</b> {festival.location}</Card.Text>
        <Card.Text><b>Date:</b> {festival.date}</Card.Text>
        <Card.Text>{festival.description}</Card.Text>
      </Card.Body>
    </Card>
  );
}
