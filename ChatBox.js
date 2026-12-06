import { useState } from "react";
import "./ChatBox.css"; // this brings in the colouring and styling

function ChatBox() {
  // this remembers what the user is currently typing without clearing
  const [typedText, setTypedText] = useState("");


  // this remebers every message that the user and the chat has sent, creating a chat history
  const [messages, setMessages] = useState([
    { sender: "houdini", text: "Welcome! I am Harry Houdini. The world's greatest escapologist of all time! Ask me anything." },
  ]);

  // this shows if Houdini is "typing" a reply right now
  const [isTyping, setIsTyping] = useState(false);

  // runs every time the user types a letter
  function handleTyping(event) {
    setTypedText(event.target.value);
  }

    // This lets the user press Enter to send
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      sendMessage();
    }
  }

  // this Runs when the user clicks Send
  async function sendMessage() {
  // If the box is empty, do nothing
  if (typedText.trim() === "" || isTyping) {
    return;
  }

  // Add the user's message to the chat
  const userMessage = { sender: "user", text: typedText };
  setMessages(oldMessages => [...oldMessages, userMessage]);

  setTypedText("");
  setIsTyping(true);

  try {
    // Send the user's message to the backend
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

    // Receive Houdini's response from the backend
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
      text: "Sorry, I couldn't connect to the server."
    }]);

  } finally {
    setIsTyping(false);
  }
}

    // adds the new message to the list of messages
    const userMessage = { sender: "user", text: typedText };
    setMessages([...messages, userMessage]);

  // this clears the typing box
    setTypedText("");
  
  setIsTyping(true); // user response is being processed

  // waits 1 second, then add Houdini's reply
    setTimeout(function () {
      // this creates a placeholder reply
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
          <p key={index} className={"message " + message.sender}>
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
          onKeyDown={handleKeyDown}
          placeholder="Type your question..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatBox;

