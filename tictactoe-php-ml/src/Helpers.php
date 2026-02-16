<?php
// src/Helpers.php

function validateMove($board, $position) {
    return $board[$position] === null;
}

function checkWinner($board) {
    $winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    foreach ($winningCombinations as $combination) {
        if ($board[$combination[0]] !== null && 
            $board[$combination[0]] === $board[$combination[1]] && 
            $board[$combination[1]] === $board[$combination[2]]) {
            return $board[$combination[0]];
        }
    }

    return null;
}

function isDraw($board) {
    return !in_array(null, $board) && checkWinner($board) === null;
}
?>