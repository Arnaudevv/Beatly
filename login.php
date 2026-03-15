<?php
session_start();

// Si ya hay sesión activa, directo al inicio
if (isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$errors     = [];
$identifier = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $identifier = trim($_POST['identifier'] ?? '');
    $password   = trim($_POST['password']   ?? '');

    // — Campos vacíos
    if (empty($identifier)) $errors['identifier'] = "Introduce tu usuario o correo.";
    if (empty($password))   $errors['password']   = "Introduce tu contraseña.";

    // — Comprobación contra la BD
    if (empty($errors)) {
        require_once 'db.php';

        $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$identifier, $identifier]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password'])) {
            $errors['general'] = "Usuario o contraseña incorrectos.";
        } else {
            // ✅ Credenciales correctas — iniciamos sesión y redirigimos
            $_SESSION['user_id']  = $user['id'];
            $_SESSION['username'] = $user['username'];
            header('Location: index.php');
            exit;
        }
    }
}

function inputClass(string $field, array $errors): string {
    return isset($errors[$field]) ? ' input-error' : '';
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar Sesión en Beatly</title>
    <meta name="description" content="Tu música y tus álbumes, todo en un reproductor web elegante y fácil de usar.">
    <link rel="icon" type="image/png" href="img/header/Isotipo.png">
    <link rel="stylesheet" href="Css/login.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>
    <a href="index.php" class="arrow-link"><span class="arrow">← </span> Volver</a>
    <div class="login-container">
        <img src="img/header/Isotipo.png" alt="logo" class="login-logo">
        <h1 class="login-title">¡Hola de <br> nuevo!</h1>

        <form class="login-form" action="login.php" method="post" novalidate>

            <p class="login-userData">Correo electrónico o nombre de usuario</p>
            <input
                type="text"
                name="identifier"
                value="<?= htmlspecialchars($identifier) ?>"
                class="login-input<?= inputClass('identifier', $errors) ?>"
            >
            <?php if (isset($errors['identifier'])): ?>
                <span class="field-error"><?= $errors['identifier'] ?></span>
            <?php endif ?>

            <p class="login-userData p-password">Contraseña</p>
            <input
                type="password"
                name="password"
                class="login-input input-password<?= inputClass('password', $errors) ?>"
            >
            <?php if (isset($errors['password'])): ?>
                <span class="field-error"><?= $errors['password'] ?></span>
            <?php endif ?>

            <?php if (isset($errors['general'])): ?>
                <p style="color: rgb(255,80,80); font-size: 12px; margin: 12px 0 0 0; text-align:center; width:100%;">
                    <?= $errors['general'] ?>
                </p>
            <?php endif ?>

            <button type="submit" class="login-button">Continuar</button>
        </form>

        <p class="signup-link sl1">
            ¿No tienes cuenta?<br>
            <a class="signup-link sl2" href="register.php">Regístrate</a>
        </p>
    </div>
</body>
</html>