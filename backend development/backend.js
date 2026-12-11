let lastOutput = '';
const keywords = {
    greetings: ['hello', 'hi', 'hey', 'whats up', 'sup', 'hows it going', 'you alright',
        'yo', 'how are things', 'how are you', 'hows your day', 'how is your day',
        'nice to meet you', 'pleased to meet you', 'how do you do',
        'its a pleasure to meet you', 'it is a pleasure to meet you',
        'good morning', 'good afternoon', 'good evening'],
    teach: ['teach', 'magic', 'trick', 'show', 'demonstrate', 'perform', 'reveal', 'explain', 'how to'],
    insult: ['idiot', 'stupid', 'dumb', 'moron', 'imbecile', 'dunce', 'simpleton',
        'halfwit', 'dimwit', 'buffoon', 'dullard', 'nincompoop', 'loser',
        'pathetic', 'useless', 'worthless', 'trash', 'garbage', 'scum',
        'coward', 'parasite', 'lowlife', 'creep', 'weirdo', 'melt', 'clown',
        'muppet', 'amateur', 'fraud', 'fraud'],
    generalQuestions: ['tell me about yourself', 'what are you all about', 'who', 'who are you', 'story', 'yourself'],
    background: ['where are you from', 'what is your background',  'background', 'born',
         'where did you grow up', 'where did you come from', 'where', 'origin', 'birthplace', 'hometown',
          'ancestry', 'heritage', 'roots', 'upbringing', 'family background'],
    jobs: ['what do you do', 'job', 'work', 'ocupation', 'vocation'],
    hobbies: ['hobby', 'hobbies', 'pastime', 'interest', 'leisure'],
    farewell: ['bye', 'goodbye', 'see you', 'see ya', 'catch you later', 'catch you in a bit',
         'later', 'peace out', 'peace', 'im out', 'take it easy', 'speak soon', 'have a good one',
          'cya', 'exit', 'quit', 'leave', 'goodnight', 'have a nice day', 'have a good evening',
           'take care', 'all the best', 'until next time', 'farewell'],
    repeat: ['repeat', 'say that again', 'one more time', "i dont understand", "what did you say"]

};

const responses = {
    greetings: [
        {text: 'Hello, My magical assistant!', probability: 0.5},
        {text: 'Hello, and welcome to my show!', probability: 0.3},
        {text: 'Hello there, I am Harry Houdini, here to help with all your magical needs!', probability: 0.2}
    ],
    teach: [
        {text: 'So you want to know about some of my tricks, well I can teach you the basics but a great magician never reveals his tricks.', probability: 0.5},
        {text: 'Of course I can show you a trick! here is a handy one i saw on this new internet trick: https://www.youtube.com/watch?v=oroOsxox0uU', probability: 0.3},
        {text: 'Here is one trick I am profoundly proud of https://www.youtube.com/watch?v=E_HHFMSmHCQ&list=PLXxUjrHIym9cuH3Wcis7rp6FNAWaO4dVN&index=1', probability: 0.2}
    ],
    insult: [
        {text: 'How dare you speak to me like that!', probability: 0.4},
        {text: 'that is harsh but fair, I will not take this personally', probability: 0.3},
        {text: 'I am Harry Houdini, I have escpaped from straightjackets underwater and still havent been hurt this badly.', probability: 0.2},
        {text: 'I will not take this! How dare you speak to me with such disrespect!', probability: 0.1}
    ],
    generalQuestions: [
        {text: 'My name is Harry Houdini, I am a master magician and escape artist. I have performed for many years. My most famous trick was escaping from a straightjacket whilst underwater.', probability: 0.5},
        {text: 'How dare you not know of me and who I am! Do some research you fool!', probability: 0.3},
        {text: 'I am master escape artist Harry Houdini, After a long career I have been immortailized on the internet and am here to help with any magical needs!', probability: 0.2}
    ],
    background: [
        {text: 'Whilst I was born in Hungary, I moved to America at a young age and have been performing magic for many years before my death in 1926.', probability: 0.5},
        {text: 'That is none of your business, I will not answer that question.', probability: 0.3},
        {text: 'Know your place my assistant, once you master the magical arts I will be able to answer these personal questions.', probability: 0.2}
    ],
    jobs: [
        {text: 'I am the world\'s premier escape artist, illusionist, and stunt performer—and in my later years, a dedicated debunker of fraudulent spiritualists and mediums. My job is simple: to defy the impossible, break free from any lock, straitjacket, or prison cell man can devise, and expose fake magic wherever it hides.', probability: 0.5},
        {text: 'I am a master magician and escape artist, I have performed for many years and have been immortalized on the internet.', probability: 0.5}
    ],
    hobbies: [
        {text: 'Outside of locks and escapes, I am deeply passionate about early aviation—I was actually the first man to fly a powered aircraft in Australia. I also spend my time collecting rare books and theatrical memorabilia, studying the history of magic, and exposing fraudulent mediums who prey on grieving people.', probability: 0.5},
        {text: 'I enjoy performing magic and escape artistry, I have been doing this for many years and have been immortalized on the internet.', probability: 0.5}
    ],
    farewell: [
        {text: 'Until next time—keep your eyes open and your locks tight.', probability: 0.5},
        {text: 'Every great act must vanish eventually; farewell for now.', probability: 0.3},
        {text: 'I must make my escape—until our paths cross again.', probability: 0.2}
    ],
    repeat: [
        {text: 'I will repeat myself, but you should pay attention the first time.', probability: 1}
    ]
};

function getResponse(category) {
    if (category === 'repeat') {
        return lastOutput
            ? `${responses.repeat[0].text} ${lastOutput}`
            : 'I have not said anything yet, please speak!';
    }

    const replies = responses[category];
    if (!replies) {
        return 'I am not sure how to respond to that.';
    }   
    const roll = Math.random();
    let total = 0;
    for (const response of replies) {
        total += response.probability;
        if (roll <= total) {
            return response.text;
        }
    }
    return replies[replies.length -1].text;

    }

function getCategory(message) {
    const cleanedMessage = message.toLowerCase()
        .replace(/['']/g, '')
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
        .trim();
    
    const input = ' ' + cleanedMessage + ' ';
    let matchedCategory = '';
    let longestMatch = 0;

    for (const category in keywords) {
        for (const phrase of keywords[category]) {
            if (input.includes(' ' + phrase + ' ') && phrase.length > longestMatch) {
                matchedCategory = category;
                longestMatch = phrase.length;
            }
        }   
    }
    return matchedCategory;
}

function getReply(message) {
    const category = getCategory(message);
    const reply = getResponse(category);

    if (category !== 'repeat') {
        lastOutput = reply;
    }

    return reply;
}

module.exports = { getReply };
