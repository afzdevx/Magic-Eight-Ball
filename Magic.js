// Variables
const userName = "";
const userQuestion = "";
const randomNumber = Math.floor(Math.random() * 8);
const responses = [
  "It is certain",
  "It is decidedly so",
  "Reply hazy try again",
  "Cannot predict now",
  "Do not count on it",
  "My sources say no",
  "Outlook not so good",
  "Signs point to yes",
];
let eightBall = "";
eightBall = responses[randomNumber];

// Printing to terminal with Ternary Operators

console.log(userName ? `Hello, ${userName}!` : "Hello!.");
console.log(
  userQuestion && userName
    ? `${userName} is wondering: ${userQuestion}`
    : userQuestion
    ? `Question: ${userQuestion}`
    : "No questions yet."
);
userQuestion && console.log(`The all mighty eight ball says: ${eightBall}`);
