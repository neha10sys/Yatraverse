// src/components/AIChat.jsx
import React, { useState } from "react";
import axios from "axios";

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await axios.post("/api/ai/chat", { message: input });
      const reply = res.data.reply || "No response";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        { role: "assistant", content: "⚠️ Error contacting AI" },
      ]);
    }
  };

  return (
    <div
      className="container my-5 p-4 rounded shadow"
      style={{
        background: "linear-gradient(135deg, #f9f9f9, #e9ecef)", // light gradient background
        minHeight: "500px",
      }}
    >
      <h2 className="mb-4 text-center">🤖 AI Assistant</h2>

      <div
        className="chat-box border p-3 mb-3 rounded"
        style={{
          height: "400px",
          overflowY: "auto",
          background: "#ffffff", // chat box background
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`mb-2 ${m.role === "user" ? "text-end" : "text-start"}`}
          >
            <b>{m.role === "user" ? "You" : "AI"}:</b> {m.content}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="d-flex">
        <input
          className="form-control"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button className="btn btn-primary ms-2">Send</button>
      </form>
    </div>
  );
}
