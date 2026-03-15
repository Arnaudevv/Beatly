<?php
session_start();
// Si no hay sesión, no hay nada que borrar
if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_once 'db.php';

    $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);

    // Destruimos la sesión tras borrar
    $_SESSION = [];
    session_destroy();
}

header('Location: index.php');
exit;