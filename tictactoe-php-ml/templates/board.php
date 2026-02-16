<?php
// filepath: c:\xampp\htdocs\camacho_ml\tictactoe-php-xampp\templates\board.php
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="assets/js/gesture-ml.js" defer></script>
    <title>Tic Tac Toe</title>
</head>
<body>
    <div class="game-container">
        <h1>Tic Tac Toe</h1>
        <div id="game-board" class="board">
            <?php for ($i = 0; $i < 9; $i++): ?>
                <div class="cell" data-index="<?php echo $i; ?>"></div>
            <?php endfor; ?>
        </div>
        <div id="status"></div>
        <button id="restart-button">Restart Game</button>
    </div>

    <script src="assets/js/app.js"></script>
</body>
</html>