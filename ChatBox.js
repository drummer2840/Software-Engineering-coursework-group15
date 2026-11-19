import { useState } from "react";

function ChatBox() {
  // This remembers what the user is currently typing without clearing
  const [typedText, setTypedText] = useState("");

  // This remebers every message that the user sent, creating a chat history
  const [messages, setMessages] = useState([]);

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
    setMessages([...messages, typedText]);

    // This clears the typing box
    setTypedText("");
  }

    const [isTyping, setIsTyping] = useState(false);

    async function handleSend() {
  setIsTyping(true);              // user response is being processed
  try {
    const reply = await getHoudiniReply(typedText); // your response logic / API call
    setMessages(prev => [...prev, { sender: "houdini", text: reply }]);
  } finally {
    setIsTyping(false);          
  }
  setTypedText("");
 }
    {isTyping & <p className="typing-indicator"> Harry Houdini is typing...</p>}

  return (
    <div>
      <h2>Chat with Houdini</h2>

      <div>
        {messages.map((message, index) => (
          <p key={index}>{message}</p>
        ))}
      </div>

      <input    // This makes "Type your question..." appear in the textbox before anything is typed
        value={typedText}
        onChange={handleTyping}
        placeholder="Type your question..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBox;