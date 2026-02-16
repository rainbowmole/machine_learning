<?php
header('Content-Type: application/json');
session_start();

// Include necessary files
require_once '../src/Controller.php';

// Initialize the controller
$controller = new Controller();

// Handle API requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['action'])) {
        switch ($data['action']) {
            case 'makeMove':
                if (isset($data['position']) && isset($data['player'])) {
                    $response = $controller->makeMove($data['position'], $data['player']);
                    echo json_encode($response);
                } else {
                    echo json_encode(['error' => 'Invalid parameters']);
                }
                break;

            case 'getGameState':
                $response = $controller->getGameState();
                echo json_encode($response);
                break;

            default:
                echo json_encode(['error' => 'Unknown action']);
                break;
        }
    } else {
        echo json_encode(['error' => 'No action specified']);
    }
} else {
    echo json_encode(['error' => 'Invalid request method']);
}
?>