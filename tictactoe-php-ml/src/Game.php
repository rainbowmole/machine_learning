<?php
class Game {
    private $board;
    private $currentPlayer;
    private $winner;
    private $isDraw;

    public function __construct() {
        $this->board = [null, null, null, null, null, null, null, null, null];
        $this->currentPlayer = 'X';
        $this->winner = null;
        $this->isDraw = false;
    }

    public function makeMove($position) {
        if ($this->board[$position] === null && $this->winner === null) {
            $this->board[$position] = $this->currentPlayer;
            $this->checkWinner();
            $this->checkDraw();
            $this->togglePlayer();
        }
    }

    private function togglePlayer() {
        $this->currentPlayer = $this->currentPlayer === 'X' ? 'O' : 'X';
    }

    private function checkWinner() {
        $winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6]             // diagonals
        ];

        foreach ($winningCombinations as $combination) {
            if ($this->board[$combination[0]] !== null &&
                $this->board[$combination[0]] === $this->board[$combination[1]] &&
                $this->board[$combination[1]] === $this->board[$combination[2]]) {
                $this->winner = $this->board[$combination[0]];
                return;
            }
        }
    }

    private function checkDraw() {
        if (!in_array(null, $this->board) && $this->winner === null) {
            $this->isDraw = true;
        }
    }

    public function getGameState() {
        return [
            'board' => $this->board,
            'currentPlayer' => $this->currentPlayer,
            'winner' => $this->winner,
            'isDraw' => $this->isDraw
        ];
    }

    public function reset() {
        $this->board = array_fill(0, 9, null);
        $this->currentPlayer = 'X';
        $this->winner = null;
        $this->isDraw = false;
    }
}
?>

<!-- In your public/index.php or a template file -->
<video id="webcam" autoplay playsinline width="480" height="480" style="position:absolute; left:0; top:0; z-index:1;"></video>
<canvas id="overlay" width="480" height="480" style="position:absolute; left:0; top:0; z-index:2; pointer-events:none;"></canvas>
<script>
const video = document.getElementById('webcam');
const canvas = document.getElementById('overlay');
const ctx = canvas.getContext('2d');

// Start webcam
navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
    video.srcObject = stream;
});

// Draw grid and marks
function drawOverlay(board) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#00FF00';
    ctx.lineWidth = 4;
    for (let i = 1; i < 3; i++) {
        // Vertical
        ctx.beginPath();
        ctx.moveTo(i * 160, 0);
        ctx.lineTo(i * 160, 480);
        ctx.stroke();
        // Horizontal
        ctx.beginPath();
        ctx.moveTo(0, i * 160);
        ctx.lineTo(480, i * 160);
        ctx.stroke();
    }

    // Draw marks
    for (let i = 0; i < 9; i++) {
        const x = (i % 3) * 160 + 80;
        const y = Math.floor(i / 3) * 160 + 80;
        if (board[i] === 'X') {
            ctx.strokeStyle = '#FF0000';
            ctx.beginPath();
            ctx.moveTo(x - 40, y - 40);
            ctx.lineTo(x + 40, y + 40);
            ctx.moveTo(x + 40, y - 40);
            ctx.lineTo(x - 40, y + 40);
            ctx.stroke();
        } else if (board[i] === 'O') {
            ctx.strokeStyle = '#0000FF';
            ctx.beginPath();
            ctx.arc(x, y, 40, 0, 2 * Math.PI);
            ctx.stroke();
        }
    }
}

// Example: update overlay with current board state
// Replace this with your actual board state from PHP via AJAX or WebSocket
let board = [null, null, null, null, null, null, null, null, null];
drawOverlay(board);

// To update overlay after a move, call drawOverlay(newBoard);
</script>