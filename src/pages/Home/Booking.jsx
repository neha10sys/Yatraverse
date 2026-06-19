import React from 'react';
import BookingForm from "../../components/BookingForm";

export default function BookingPage() {
  const experienceId = new URLSearchParams(window.location.search).get("exp");

  return (
    <section
      style={{
        minHeight: "100vh",
        paddingTop: "100px",
        paddingBottom: "80px",
        background: "linear-gradient(135deg, #434343, #000000)",
        color: "#fff",
      }}
    >
      <div className="container">
        <h2 className="mb-5 text-center fw-bold" style={{ color: "#ffdd57" }}>
          📌 Book Your Experience
        </h2>
        <div
          className="card shadow-lg p-4 mx-auto"
          style={{
            maxWidth: "500px",
            borderRadius: "15px",
            backgroundColor: "rgba(255,255,255,0.95)",
            color: "#333",
          }}
        >
          <BookingForm experienceId={experienceId} />
        </div>
      </div>
    </section>
  );
}
