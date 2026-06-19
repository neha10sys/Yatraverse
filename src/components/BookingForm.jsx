import React, { useState } from 'react';
import axios from 'axios';

export default function BookingForm({ experienceId }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [people, setPeople] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/bookings', { experienceId, name, email, people });
      alert('✅ Booking created. Proceed to payment (if needed).');
    } catch (err) {
      console.error(err);
      alert('⚠️ Error creating booking');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="form-control my-3 py-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your Name"
        required
      />
      <input
        type="email"
        className="form-control my-3 py-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="number"
        className="form-control my-3 py-2"
        value={people}
        min="1"
        onChange={(e) => setPeople(e.target.value)}
        placeholder="No. of People"
        required
      />
      <button
        className="btn w-100 mt-3 fw-bold"
        style={{
          background: "linear-gradient(90deg, #667eea, #764ba2)",
          color: "#fff",
          border: "none",
          padding: "10px 0",
          borderRadius: "8px",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Confirm Booking
      </button>
    </form>
  );
}
