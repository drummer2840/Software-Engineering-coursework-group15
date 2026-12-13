import { useState } from "react";
import "./ChatBox.css";

const backendUrl = process.env.REACT_APP_BACKEND_URL || "http://localhost:3000";

function ChatBox() {
  const [typedText, setTypedText] = useState("");
  const [messages, setMessages] = useState([
    { sender: "houdini", text: "Welcome! I am Harry Houdini. The world's greatest escapologist of all time! Ask me anything." },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event) {
    event.preventDefault();

    const message = typedText.trim();
    if (message === "" || isTyping) {
      return;
    }

    setMessages(oldMessages => [...oldMessages, { sender: "user", text: message }]);
    setTypedText("");
    setError("");
    setIsTyping(true);

    try {
      const response = await fetch(backendUrl + "/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data = await response.json();
      if (typeof data.reply !== "string" || data.reply.trim() === "") {
        throw new Error("Invalid chat reply");
      }

      setMessages(oldMessages => [...oldMessages, { sender: "houdini", text: data.reply }]);
    } catch {
      setError("Couldn't get a reply. Check that the backend is running and try again.");
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <div className="chatbox">
      <h2>Chat with Houdini</h2>

      <div className="messages" role="log" aria-label="Conversation">
        {messages.map((message, index) => (
          <p key={index} className={"message " + message.sender}>
            <strong>{message.sender === "user" ? "You" : "Houdini"}:</strong>{" "}
            {message.text}
          </p>
        ))}
        {isTyping && <p className="typing-indicator">Harry Houdini is typing...</p>}
      </div>

      {error && <p role="alert">{error}</p>}

      <form className="input-row" onSubmit={sendMessage}>
        <input
          aria-label="Your question"
          value={typedText}
          onChange={event => setTypedText(event.target.value)}
          placeholder="Type your question..."
          maxLength={300}
        />
        <button type="submit" disabled={isTyping || typedText.trim() === ""}>Send</button>
      </form>
    </div>
  );
}

export default ChatBox;
