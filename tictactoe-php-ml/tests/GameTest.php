<?php
use PHPUnit\Framework\TestCase;

require_once '../src/Game.php';

class GameTest extends TestCase
{
    private $game;

    protected function setUp(): void
    {
        $this->game = new Game();
    }

    public function testInitialGameState()
    {
        $this->assertEquals([null, null, null, null, null, null, null, null, null], $this->game->getBoard());
        $this->assertEquals('X', $this->game->getCurrentPlayer());
        $this->assertNull($this->game->getWinner());
        $this->assertFalse($this->game->isDraw());
    }

    public function testPlayerXMakesMove()
    {
        $this->game->makeMove(0);
        $this->assertEquals('X', $this->game->getBoard()[0]);
        $this->assertEquals('O', $this->game->getCurrentPlayer());
    }

    public function testPlayerOMakesMove()
    {
        $this->game->makeMove(0);
        $this->game->makeMove(1);
        $this->assertEquals('O', $this->game->getBoard()[1]);
        $this->assertEquals('X', $this->game->getCurrentPlayer());
    }

    public function testWinningCondition()
    {
        $this->game->makeMove(0); // X
        $this->game->makeMove(1); // O
        $this->game->makeMove(3); // X
        $this->game->makeMove(4); // O
        $this->game->makeMove(6); // X

        $this->assertEquals('X', $this->game->getWinner());
        $this->assertFalse($this->game->isDraw());
    }

    public function testDrawCondition()
    {
        $this->game->makeMove(0); // X
        $this->game->makeMove(1); // O
        $this->game->makeMove(2); // X
        $this->game->makeMove(3); // O
        $this->game->makeMove(4); // X
        $this->game->makeMove(5); // O
        $this->game->makeMove(6); // X
        $this->game->makeMove(7); // O
        $this->game->makeMove(8); // X

        $this->assertNull($this->game->getWinner());
        $this->assertTrue($this->game->isDraw());
    }
}
?>