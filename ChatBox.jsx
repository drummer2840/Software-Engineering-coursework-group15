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
 async function sendMessage() {
    if (typedText.trim() === "" || isTyping) {
        return;
    }

    const userMessage = {
        sender: "user",
        text: typedText
    };

    setMessages(oldMessages => [...oldMessages, userMessage]);
    setTypedText("");
    setIsTyping(true);

    try {
        // Send the message to the backend
        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: typedText
            })
        });

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        // Receive the backend's response
        const data = await response.json();

        const houdiniReply = {
            sender: "houdini",
            text: data.reply
        };

        setMessages(oldMessages => [...oldMessages, houdiniReply]);

    } catch (error) {
        console.error(error);

        setMessages(oldMessages => [...oldMessages, {
            sender: "houdini",
            text: "Unable to connect to the backend."
        }]);

    } finally {
        setIsTyping(false);
    }


    // Adds the new message to the list of messages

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

