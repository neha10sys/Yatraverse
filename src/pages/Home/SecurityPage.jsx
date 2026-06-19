import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SecurityPage() {
  const [weather, setWeather] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        // Weather API
        const weatherRes = await axios.get(
          "https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true"
        );
        setWeather(weatherRes.data.current_weather);

        // Security alerts (mock backend API)
        const alertsRes = await axios.get("/api/security/alerts");
        setAlerts(alertsRes.data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  return (
    <main
      style={{
        marginTop: "60px",
        minHeight: "100vh",
        padding: "50px 0",
        background: "linear-gradient(135deg, #434343, #000000)", 
      }}
    >
      <div className="container p-4 bg-white rounded-4 shadow-lg">
        <h2 className="mb-4 text-center fw-bold text-primary">
          🔐 Travel Security Updates
        </h2>

        {/* Weather Section */}
        <section className="mb-5 p-4 bg-light rounded-3 shadow-sm">
          <h4 className="mb-3">🌤️ Current Weather (Delhi)</h4>
          {weather ? (
            <p className="lead">
              Temperature: <strong>{weather.temperature}°C</strong> | Windspeed:{" "}
              <strong>{weather.windspeed} km/h</strong>
            </p>
          ) : (
            <p className="text-muted">Loading weather...</p>
          )}
        </section>

        {/* Alerts Section */}
        <section className="p-4 bg-light rounded-3 shadow-sm">
          <h4 className="mb-3">⚠️ Tourist Alerts</h4>
          {alerts.length > 0 ? (
            <ul className="list-group">
              {alerts.map((a, i) => (
                <li key={i} className="list-group-item">
                  {a.message}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-success fw-bold">
              ✅ No current alerts. Safe to travel!
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
