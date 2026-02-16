# Tic Tac Toe with Gesture Recognition

This project is a web-based Tic Tac Toe game that utilizes a machine learning model to recognize user gestures through a webcam. The game allows players to make moves by performing specific gestures, making it an interactive and engaging experience.

## Project Structure

```
tictactoe-php-ml
├── public
│   ├── index.php          # Entry point of the application
│   ├── api.php            # Handles API requests for game actions
│   ├── .htaccess          # Apache configuration for URL rewriting
│   ├── assets
│   │   ├── css
│   │   │   └── style.css  # Styles for the web application
│   │   ├── js
│   │   │   ├── app.js     # Main JavaScript logic for user interactions
│   │   │   └── gesture-ml.js # Script for gesture recognition using ML
│   │   └── models
│   │       └── teachable-model.json # Trained ML model for gesture recognition
├── src
│   ├── Game.php           # Game class managing the game state
│   ├── AI.php             # AI class for computer player logic
│   ├── Controller.php     # Controller class for handling game logic
│   └── Helpers.php        # Utility functions for the application
├── templates
│   ├── header.php         # Header template for the web application
│   ├── footer.php         # Footer template for the web application
│   └── board.php          # Template for rendering the game board
├── config
│   └── config.php         # Configuration settings for the application
├── tests
│   └── GameTest.php       # Unit tests for the Game class
└── README.md              # Project documentation
```

## Setup Instructions

1. **Clone the Repository**: Clone this repository to your local machine.

2. **Install XAMPP**: Ensure you have XAMPP installed on your machine. You can download it from [Apache Friends](https://www.apachefriends.org/index.html).

3. **Place the Project in XAMPP**: Move the `tictactoe-php-ml` folder into the `htdocs` directory of your XAMPP installation.

4. **Start XAMPP**: Launch the XAMPP Control Panel and start the Apache server.

5. **Access the Application**: Open your web browser and navigate to `http://localhost/tictactoe-php-ml/public/index.php` to start playing the game.

## Usage

- The game board will be displayed in your browser.
- Use your webcam to perform gestures that correspond to moves in the game.
- The machine learning model will recognize your gestures and update the game state accordingly.

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or features you would like to add.

## License

This project is open-source and available under the MIT License.