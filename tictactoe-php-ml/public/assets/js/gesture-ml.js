// filepath: c:\xampp\htdocs\camacho_ml\tictactoe-php-xampp\public\assets\js\gesture-ml.js
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');
const modelURL = 'assets/models/teachable-model.json';
let model;

// Load the machine learning model
async function loadModel() {
    model = await tf.loadLayersModel(modelURL);
    console.log('Model loaded');
}

// Start the webcam
async function startWebcam() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
}

// Capture the video frame and make predictions
async function detectGesture() {
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const inputTensor = tf.browser.fromPixels(imageData).resizeNearestNeighbor([224, 224]).expandDims(0).toFloat().div(255);
    
    const predictions = await model.predict(inputTensor).data();
    const gesture = predictions.indexOf(Math.max(...predictions));

    handleGesture(gesture);
}

// Handle the detected gesture
function handleGesture(gesture) {
    // Map gesture index to board position
    const positionMap = {
        0: 0, // Gesture for position 1
        1: 1, // Gesture for position 2
        2: 2, // Gesture for position 3
        3: 3, // Gesture for position 4
        4: 4, // Gesture for position 5
        5: 5, // Gesture for position 6
        6: 6, // Gesture for position 7
        7: 7, // Gesture for position 8
        8: 8  // Gesture for position 9
    };

    const position = positionMap[gesture];
    if (position !== undefined) {
        // Send the move to the server or update the game state
        makeMove(position);
    }
}

// Make a move in the game
function makeMove(position) {
    // Implement the logic to send the move to the server or update the game state
    console.log(`Making move at position: ${position}`);
}

// Initialize the application
async function init() {
    await loadModel();
    await startWebcam();
    setInterval(detectGesture, 1000); // Detect gestures every second
}

init();