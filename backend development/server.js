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
    const userMessage = req.body.message;

    console.log("Received message:", userMessage);

    const reply = getReply(userMessage);

    res.json({
        reply: reply
    });
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});