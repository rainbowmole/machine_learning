<?php
class Controller {
    private $game;

    public function __construct() {
        $this->game = new Game();
    }

    public function initializeGame() {
        $this->game->reset();
        return $this->game->getGameState();
    }

    public function makeMove($position) {
        if ($this->game->isValidMove($position)) {
            $this->game->makeMove($position);
            return $this->game->getGameState();
        }
        return null;
    }

    public function getGameState() {
        return $this->game->getGameState();
    }
}
?>