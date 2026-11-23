import React, { useState } from "react";
import "./ChatBox.css";


function ChatBox() {
  // This remembers what the user is currently typing without clearing
  const [typedText, setTypedText] = useState("");


  // This remebers every message that the user and the chat has sent, creating a chat history
  const [messages, setMessages] = useState([
    { sender: "houdini", text: "Welcome! I am Harry Houdini. The world's greatest escapologist of all time! Ask me anything." },
  ]);

  // This shows if Houdini is "typing" a reply right now
  const [isTyping, setIsTyping] = useState(false);

  // Runs every time the user types a letter
  function handleTyping(event) {
    setTypedText(event.target.value);
  }

  // This Runs when the user clicks Send
  function sendMessage() {
    // If the box is empty, do nothing
    if (typedText.trim() === "") {
      return;
    }

    // Adds the new message to the list of messages
    const userMessage = { sender: "user", text: typedText };
    setMessages([...messages, userMessage]);

  // This clears the typing box
    setTypedText("");
  
  setIsTyping(true); // user response is being processed

  // Wait 1 second, then add Houdini's reply
    setTimeout(function () {
      // This creates a placeholder reply
      const houdiniReply = {
        sender: "houdini",
        text: "Ah, an interesting question! Let me have a think...", // your response logic / API call
      };

      setMessages(function (oldMessages) {
        return [...oldMessages, houdiniReply];
      });
      setIsTyping(false);
    }, 1000);
}

   return (
    <div className="chatbox">
      <h2>Chat with Houdini</h2>

      <div className="messages">
        {messages.map((message, index) => (
          <p key={index} className={`message ${message.sender}`}>
            <strong>{message.sender === "user" ? "You" : "Houdini"}:</strong>{" "}
            {message.text}
          </p>
        ))}

        {isTyping && <p className="typing-indicator"> Harry Houdini is typing...</p>}
      </div>

      <div className="input-row">
        <input    // This makes "Type your question..." appear in the textbox before anything is typed
          value={typedText}
          onChange={handleTyping}
          placeholder="Type your question..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
 );
}

export default ChatBox;

