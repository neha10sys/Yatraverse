// src/pages/TravelBuddyPage.jsx
import React from "react";
import TravelBuddyCard from "../../components/TravelBuddyCard";

export default function TravelBuddyPage() {
  const buddies = [
    {
      id: 1,
      name: "Arjun the Explorer 🏔️",
      tagline: "Mountain enthusiast",
      nextTrip: "Ladakh expedition",
    },
    {
      id: 2,
      name: "Priya the Culture Seeker 🎨",
      tagline: "Heritage lover",
      nextTrip: "Kerala backwaters",
    },
    {
      id: 3,
      name: "Rahul the Storyteller 📸",
      tagline: "Visual artist",
      nextTrip: "Rajasthan photo tour",
    },
  ];

  const appFeatures = [
    {
      title: "👤 User Accounts & Profiles",
      points: [
        "Sign up / login via email or social media",
        "Personal bio, travel interests, profile pic",
        "Travel history, achievements & privacy settings",
      ],
    },
    {
      title: "🌐 Social Connectivity",
      points: [
        "Add friends & follow users",
        "Friend suggestions via location & interests",
        "Activity feed with likes, comments & shares",
      ],
    },
    {
      title: "💬 Chat & Communication",
      points: [
        "One-to-one & group chats",
        "Media sharing (photos/videos)",
        "Voice & video calls (optional)",
      ],
    },
    {
      title: "🗺️ Trip Planning & Groups",
      points: [
        "Create trips with destination & dates",
        "Invite friends & plan itineraries",
        "Group polls & voting for decisions",
      ],
    },
    {
      title: "✨ Travel Discovery",
      points: [
        "Find buddies with same destination/dates",
        "Explore trending trips & local events",
        "Personalized recommendations",
      ],
    },
    {
      title: "🔔 Notifications & Alerts",
      points: [
        "Trip invites, chat messages, reminders",
        "Friend requests & likes",
      ],
    },
    {
      title: "📸 Media & Sharing",
      points: [
        "Upload photos, videos & travel journals",
        "Tag friends & locations",
        "Share public or private stories",
      ],
    },
    {
      title: "🤖 Advanced Features",
      points: [
        "AI-based buddy suggestions",
        "Map integration & expense splitting",
        "Gamification: badges & achievements",
      ],
    },
  ];

  return (
    <main
      style={{
        marginTop: "8px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #434343, #000000)",
        padding: "50px 0",
      }}
    >
      <div className="container my-5 p-4 bg-white rounded-4 shadow-lg">
        {/* Heading */}
        <h2 className="mb-4 text-center fw-bold text-primary">🤝 Travel Buddy</h2>
        <p className="text-center mb-5 text-muted">
          Connect with kindred spirits who share your passion for exploration.
          Find travel companions, share magical moments, and create lifelong
          friendships with <span className="fw-bold">YatraVerse TravelBuddy</span>.
        </p>

        {/* Buddy Cards in Grid */}
        <section className="mt-4">
          <div className="row">
            {buddies.map((buddy) => (
              <div key={buddy.id} className="col-md-4 mb-4">
                <TravelBuddyCard buddy={buddy} />
              </div>
            ))}
          </div>
        </section>

        {/* Exclusive Features */}
        <section className="mt-5">
          <h3 className="fw-bold text-center text-dark mb-4">
            ✨ Exclusive Highlights
          </h3>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="p-3 bg-light rounded-3 shadow-sm">
                🧑‍🤝‍🧑 <strong>Buddy for Solo Travelers</strong>
                <p className="text-muted small mt-2">
                  Never travel alone! Find safe & compatible partners.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-3 bg-light rounded-3 shadow-sm">
                👩‍🦰 <strong>Women Safety First</strong>
                <p className="text-muted small mt-2">
                  Verified female-only groups & SOS support.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-3 bg-light rounded-3 shadow-sm">
                📞 <strong>24/7 Helplines</strong>
                <p className="text-muted small mt-2">
                  Quick access to emergency contacts & travel help.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full App Features */}
        <section className="mt-5">
          <h3 className="fw-bold text-center text-dark mb-4">
            📱 TravelBuddy App Features
          </h3>
          <div className="row">
            {appFeatures.map((feature, idx) => (
              <div key={idx} className="col-md-6 mb-4">
                <div className="p-4 bg-light rounded-3 shadow-sm h-100">
                  <h5 className="fw-bold mb-3">{feature.title}</h5>
                  <ul className="text-muted small text-start ps-3">
                    {feature.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Playstore Promo Section */}
        <div
          className="text-center mt-5 p-4 rounded-4 shadow-lg"
          style={{ background: "rgba(255,255,255,0.85)" }}
        >
          <h3 className="fw-bold mb-3">📲 Download TravelBuddy App</h3>
          <p className="text-muted mb-3">
            Take your travel connections on the go. Chat, find buddies nearby,
            and explore India smarter & safer with our dedicated app.
          </p>
          <button
            type="button"
            className="btn btn-dark px-4 py-2"
            onClick={() =>
              alert("🚀 TravelBuddy App coming soon on Playstore!")
            }
          >
            ▶️ Get it on Playstore
          </button>
        </div>
      </div>
    </main>
  );
}
