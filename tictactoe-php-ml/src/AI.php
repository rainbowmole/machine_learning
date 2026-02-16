<?php
class AI {
    private $board;
    private $player;

    public function __construct($board, $player) {
        $this->board = $board;
        $this->player = $player;
    }

    public function getBestMove() {
        // Implement logic to determine the best move for the AI player
        // This could involve checking for winning moves, blocking the opponent, etc.
        // For now, return a random available position
        $availablePositions = array_keys(array_filter($this->board, function($cell) {
            return $cell === null;
        }));

        if (empty($availablePositions)) {
            return null; // No available moves
        }

        return $availablePositions[array_rand($availablePositions)];
    }
}
?>