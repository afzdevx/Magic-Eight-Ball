# Magic Eight Ball

A JavaScript implementation of the classic Magic Eight Ball fortune-telling toy.

## About

This project recreates the nostalgic Magic Eight Ball experience in code. Ask the all-mighty eight ball a yes-or-no question and receive one of eight mystical responses!

## Features

- **Random Responses**: Get one of 8 authentic Magic Eight Ball responses
- **Personalized Output**: Customize with your name and questions
- **Simple & Lightweight**: Pure JavaScript with no external dependencies
- **Easy to Run**: Just run the script and get your answers

## Magic Eight Ball Responses

The eight ball has the following responses:

1. It is certain
2. It is decidedly so
3. Reply hazy try again
4. Cannot predict now
5. Do not count on it
6. My sources say no
7. Outlook not so good
8. Signs point to yes

## Getting Started

### Prerequisites

- Node.js (or any JavaScript runtime environment)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/afzdevx/Magic-Eight-Ball.git
cd Magic-Eight-Ball
```

2. Run the Magic Eight Ball:
```bash
node Magic.js
```

## Usage

Edit `Magic.js` to customize your experience:

```javascript
const userName = "Your Name";
const userQuestion = "Will I succeed?";
```

Then run the script to get your answer!

### Example Output

```
Hello, Alice!
Alice is wondering: Will I succeed?
The all mighty eight ball says: Signs point to yes
```

## How It Works

The script:
1. Takes your name and question as input
2. Generates a random number between 0-7
3. Selects a response from the array based on that number
4. Displays personalized output using ternary operators

## Code Structure

- `Magic.js` - Main script containing the Magic Eight Ball logic
- Response array with 8 authentic fortune-telling responses
- Ternary operators for conditional output formatting

## Future Enhancements

- Interactive CLI for user input
- Add more response variations
- Track question history and responses
- Web-based interface

## Contributing

Feel free to fork this project and submit pull requests with improvements!

## License

This project is open source and available to everyone.

## Have Fun

Ask your questions and let the magic eight ball guide your way!
