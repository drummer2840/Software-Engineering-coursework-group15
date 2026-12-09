const { getReply } = require('./backend.js');
const express = require('express');

const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Houdini chatbot is running!');
});

// Receives messages from the frontend
app.post('/chat', (req, res) => {
    const userMessage = req.body?.message;

    // Validate message data type
    if (typeof userMessage !== 'string') {
        return res.status(400).json({
            reply: "Invalid message format."
        });
    }

    // Prevent empty messages
    if (userMessage.trim().length === 0) {
        return res.status(400).json({
            reply: "I may be an illusionist, but I'm not a mind reader."
        });
    }

    // Enforce maximum character limit
    if (userMessage.length > 300) {
        return res.status(400).json({
            reply: "Keep your questions a little shorter, my friend."
        });
    }

    // Process validated message
    const reply = getReply(userMessage);

    res.json({ reply: reply });
});
app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});