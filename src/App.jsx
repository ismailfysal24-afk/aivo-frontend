import React, { useState } from 'react'

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { sender: "user", text: input }])
    setInput("")
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: "aivo", text: "🤖 This is a demo response from Aivo!" }])
    }, 800)
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "20px auto" }}>
      <h1 style={{ textAlign: "center" }}>Aivo</h1>
      <div style={{ background: "#f1f1f1", padding: "10px", textAlign: "center", marginBottom: "10px" }}>
        {/* Banner Ad Slot */}
        <span style={{ color: "#555" }}>Your Ad Here</span>
      </div>
      <div style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "10px", minHeight: "300px", marginBottom: "10px", background: "#fff" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.sender === "user" ? "right" : "left" }}>
            <p style={{ display: "inline-block", padding: "8px 12px", borderRadius: "12px", background: msg.sender === "user" ? "#0084ff" : "#e5e5ea", color: msg.sender === "user" ? "white" : "black" }}>
              {msg.text}
            </p>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <input 
          style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Ask Aivo anything..."
        />
        <button onClick={handleSend} style={{ padding: "10px 15px", borderRadius: "8px", background: "#0084ff", color: "white", border: "none" }}>
          Send
        </button>
      </div>
    </div>
  )
}
