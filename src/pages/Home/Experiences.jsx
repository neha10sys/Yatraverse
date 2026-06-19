import React from "react";
import ExperienceCard from "../../components/Experiences/ExperienceCard";

const experiences = [
  {
    _id: 1,
    title: "Royal Rajasthani Feast",
    image: "https://i.pinimg.com/736x/2f/59/6a/2f596ab0d64147467f5b9e463bc16717.jpg",
    location: "Jaipur, Rajasthan",
    price: 2500,
  },
  {
    _id: 2,
    title: "Himalayan Sunrise Trek",
    image: "https://i.pinimg.com/1200x/b0/4b/25/b04b25028a751db34d556b0068a7f90e.jpg",
    location: "Manali, Himachal Pradesh",
    price: 1800,
  },
  {
    _id: 3,
    title: "Kerala Bamboo Home Stay",
    image: "https://i.pinimg.com/1200x/6d/a7/99/6da79917e92ff787325185d243a1cf46.jpg",
    location: "Kerala",
    price: 3200,
  },
  {
    _id: 4,
    title: "Kullu Handicraft Pula Chappal",
    image: "https://i.pinimg.com/736x/c6/0d/65/c60d65b2adbf7e0d63fdcaedda91fe76.jpg",
    location: "Kullu, Himachal Pradesh",
    price: 1500,
  },
  {
    _id: 5,
    title: "Hyderabad Craft Village",
    image: "https://i.pinimg.com/736x/2e/0e/d5/2e0ed5ddd024d4be73e11e01acdb25df.jpg",
    location: "Hyderabad, Telangana",
    price: 2000,
  },
  {
    _id: 6,
    title: "Kerala Houseboat Experience",
    image: "https://i.pinimg.com/1200x/6b/b6/29/6bb629d9471c6793f1e2f9820991e3a6.jpg",
    location: "Kerala",
    price: 4000,
  },
];

export default function Experiences() {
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
          🍛 Local Experiences
        </h2>
        <div className="row g-4">
          {experiences.map((exp) => (
            <div className="col-sm-6 col-md-4" key={exp._id}>
              <ExperienceCard
                exp={exp}
                style={{
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.7)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.5)";
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
