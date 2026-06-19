import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function InsightsPage() {
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    // 🔹 Dummy data for now
    const dummyData = {
      trips: 12,
      rewards: 5,
      buddies: 8,
      hours: 120,
      tripsByMonth: [
        { month: "Jan", trips: 2 },
        { month: "Feb", trips: 1 },
        { month: "Mar", trips: 3 },
        { month: "Apr", trips: 2 },
        { month: "May", trips: 4 },
      ],
      categories: [
        { name: "Heritage", value: 4 },
        { name: "Adventure", value: 3 },
        { name: "Festivals", value: 2 },
        { name: "Nature", value: 3 },
      ],
    };

    setInsights(dummyData);
  }, []);

  if (!insights)
    return <p className="text-center mt-5">Loading your travel insights...</p>;

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <main
      style={{
        marginTop: "60px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #232526, #414345)",
        padding: "50px 0",
      }}
    >
      <div className="container p-4 bg-white rounded-4 shadow-lg">
        <h2 className="mb-5 text-center fw-bold text-primary">
          📊 Your Travel Insights
        </h2>

        {/* Stats cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-3">
            <div className="card text-center p-3 shadow-sm h-100">
              <h4>🌍 Trips</h4>
              <p className="fs-5">{insights.trips}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center p-3 shadow-sm h-100">
              <h4>🏆 Rewards</h4>
              <p className="fs-5">{insights.rewards}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center p-3 shadow-sm h-100">
              <h4>🤝 Travel Buddies</h4>
              <p className="fs-5">{insights.buddies}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center p-3 shadow-sm h-100">
              <h4>⏳ Hours Explored</h4>
              <p className="fs-5">{insights.hours}</p>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="mb-5">
          <h5 className="mb-3">📅 Trips by Month</h5>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={insights.tripsByMonth}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="trips" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div>
          <h5 className="mb-3">🗂️ Categories Explored</h5>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={insights.categories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {insights.categories.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}
