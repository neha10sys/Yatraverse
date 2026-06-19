// src/pages/AIPage.jsx
import React from "react";
import AIChat from "../../components/AIChat";

export default function AIPage() {
  return (
    <main
      style={{
        marginTop: "60px",
        background: "linear-gradient(135deg, #434343, #000000)", // page background
        minHeight: "100vh",
        paddingTop: "20px",
      }}
    >
      <AIChat />
    </main>
  );
}
