<?php
session_start();

// Include necessary files
require_once '../src/Game.php';
require_once '../src/AI.php';
require_once '../src/Controller.php';
require_once '../src/Helpers.php';

// Initialize the game
$controller = new Controller();
$gameState = $controller->initializeGame();

// Include the header template
include '../templates/header.php';
?>

<main class="three-col">
  <section class="side left">
    <button id="pick-x" class="pick-btn pick-x">X</button>
  </section>

  <section class="center">
    <div class="top-choice">
      <button id="ai-first" class="who-btn">AI Goes First</button>
    </div>

    <div class="video-wrapper">
      <video id="webcam" autoplay playsinline muted></video>
      <canvas id="overlay"></canvas>
    </div>

    <div class="bottom-choice">
      <button id="go-first" class="who-btn">You Go First</button>
    </div>

    <div class="start-row">
      <button id="start-game" class="btn primary">Start Game</button>
      <button id="reset-game" class="btn">Restart</button>
      <span id="game-status" class="status">Choose side and who goes first, then press Start.</span>
    </div>
  </section>

  <section class="side right">
    <button id="pick-o" class="pick-btn pick-o">O</button>
  </section>
</main>

<?php include '../templates/footer.php'; ?>
<script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.18.0/dist/tf.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8/dist/teachablemachine-image.min.js"></script>
<script src="assets/js/app.js"></script>