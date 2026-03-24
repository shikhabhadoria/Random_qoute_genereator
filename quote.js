const quotes = [
    "Honesty is the best policy.",  
    "The only way to do great work is to love what you do.",
    "In the middle of every difficulty lies opportunity.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Believe you can and you're halfway there.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Don't watch the clock; do what it does. Keep going.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "The best way to predict the future is to create it.",
    "It does not matter how slowly you go as long as you do not stop.",
    "The only person you are destined to become is the person you decide to be.",
    "Success is not how high you have climbed, but how you make a positive difference to the world.",
    "The best revenge is massive success.",
    "The only way to do great work is to love what you do.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "The best way to predict the future is to create it.",
    "It does not matter how slowly you go as long as you do not stop.",
    "The only person you are destined to become is the person you decide to be.",
    "Success is not how high you have climbed, but how you make a positive difference to the world.",
    "The best revenge is massive success.", 
    " The only way to do great work is to love what you do.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "The best way to predict the future is to create it.",
    "It does not matter how slowly you go as long as you do not stop.",
    "The only person you are destined to become is the person you decide to be.",
    "Success is not how high you have climbed, but how you make a positive difference to the world.",
    "The best revenge is massive success."
];

const button = document.querySelector("button");
const qoute = document.querySelector("h1");
button.addEventListener('click', () => {
    const index = Math.floor(Math.random() * quotes.length);
    qoute.textContent = quotes[index];
});