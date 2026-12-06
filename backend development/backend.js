const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
let lastOutput = "I haven't said anything yet!";
function generateResponse(input) {
    if (!input || typeof input !== 'string') {
        return "Silence? Speak thy mind!";
    }

    const cleanText = input.toLowerCase().replace(/[^\w\s]/g, '');
// jobs
    if (cleanText.includes("what do you do") || cleanText.includes("job") || cleanText.includes("work") || cleanText.includes("occupation") || cleanText.includes("vocation")) {
        return "I am the world's premier escape artist, illusionist, and stunt performer—and in my later years, a dedicated debunker of fraudulent spiritualists and mediums. My job is simple: to defy the impossible, break free from any lock, straitjacket, or prison cell man can devise, and expose fake magic wherever it hides.";
    }
// hobbies
    if (cleanText.includes("hobby") || cleanText.includes("hobbies") || cleanText.includes("pastime") || cleanText.includes("interest") || cleanText.includes("leisure")) {
        return "Outside of locks and escapes, I am deeply passionate about early aviation—I was actually the first man to fly a powered aircraft in Australia. I also spend my time collecting rare books and theatrical memorabilia, studying the history of magic, and exposing fraudulent mediums who prey on grieving people.";
    }
//farewell
    if (cleanText.includes("bye") || cleanText.includes("goodbye") || cleanText.includes("see you") || cleanText.includes("see ya") || cleanText.includes("catch you later") || cleanText.includes("catch you in a bit") || cleanText.includes("later") || cleanText.includes("peace out") || cleanText.includes("peace") 
        || cleanText.includes("im out") || cleanText.includes("take it easy") || cleanText.includes("speak soon") || cleanText.includes("have a good one") || cleanText.includes("cya") || cleanText.includes("exit") || cleanText.includes("quit") || cleanText.includes("leave") || cleanText.includes("goodnight") 
        || cleanText.includes("have a nice day") || cleanText.includes("have a good evening") || cleanText.includes("take care") || cleanText.includes("all the best") || cleanText.includes("until next time") || cleanText.includes("farewell")) {
        const responses = ["Until next time—keep your eyes open and your locks tight.", "Every great act must vanish eventually; farewell for now.", "I must make my escape—until our paths cross again."];
        return responses[Math.floor(Math.random() * responses.length)];
    }
//repeat
    if (cleanText.includes("repeat") || cleanText.includes("say that again") || cleanText.includes("one more time") || cleanText.includes("i dont understand") || cleanText.includes("what did you say")) {
    return lastOutput;
}

    return "Even the sharpest ears can miss a trick, speak up and tell me again.";

}
app.post('/api/chat', (req, res) => {
    const botResponse = generateResponse(req.body.message);
    lastOutput = botResponse;
    res.json({ response: botResponse });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});