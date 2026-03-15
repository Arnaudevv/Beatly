<?php
session_start();

// Si ya hay sesión activa, directo al inicio
if (isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$errors   = [];
$username = '';
$email    = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $username         = trim($_POST['username']         ?? '');
    $email            = trim($_POST['email']            ?? '');
    $password         = trim($_POST['password']         ?? '');
    $password_confirm = trim($_POST['password_confirm'] ?? '');

    // — Username
    if (empty($username))                                          $errors['username'] = "El nombre de usuario es obligatorio.";
    elseif (strlen($username) < 3 || strlen($username) > 20)      $errors['username'] = "Debe tener entre 3 y 20 caracteres.";
    elseif (!preg_match('/^[a-zA-Z0-9_]+$/', $username))          $errors['username'] = "Solo letras, números y guiones bajos.";

    // — Email
    if (empty($email))                                            $errors['email'] = "El correo electrónico es obligatorio.";
    elseif (!filter_var($email, FILTER_VALIDATE_EMAIL))           $errors['email'] = "El correo electrónico no es válido.";

    // — Contraseña
    if (empty($password))                                         $errors['password'] = "La contraseña es obligatoria.";
    elseif (strlen($password) < 8)                                $errors['password'] = "Debe tener al menos 8 caracteres.";

    // — Repetir contraseña
    if (empty($password_confirm))                                 $errors['password_confirm'] = "Repite la contraseña.";
    elseif ($password !== $password_confirm)                      $errors['password_confirm'] = "Las contraseñas no coinciden.";

    // — Todo correcto: guardar en BD e iniciar sesión
    if (empty($errors)) {
        require_once 'db.php';

        $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$username, $email]);

        if ($stmt->fetch()) {
            $errors['username'] = "El nombre de usuario o correo ya está en uso.";
        } else {
            $hash = password_hash($password, PASSWORD_BCRYPT);

            $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
            $stmt->execute([$username, $email, $hash]);

            // ✅ Iniciamos sesión directamente y redirigimos
            $_SESSION['user_id']  = $pdo->lastInsertId();
            $_SESSION['username'] = $username;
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
    <title>Regístrate en Beatly</title>
    <meta name="description" content="Tu música y tus álbumes, todo en un reproductor web elegante y fácil de usar.">
    <link rel="icon" type="image/png" href="img/header/Isotipo.png">
    <link rel="stylesheet" href="Css/login.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>
    <a href="index.php" class="arrow-link"><span class="arrow">← </span> Volver</a>
    <div class="login-container">
        <img src="img/header/Isotipo.png" alt="logo" class="login-logo">
        <h1 class="login-title">¡Bienvenido <br> a Beatly!</h1>

        <form class="login-form" action="register.php" method="post" novalidate>

            <!-- Username -->
            <p class="login-userData">Nombre de usuario</p>
            <input
                type="text"
                name="username"
                value="<?= htmlspecialchars($username) ?>"
                class="login-input input-username<?= inputClass('username', $errors) ?>"
            >
            <?php if (isset($errors['username'])): ?>
                <span class="field-error"><?= $errors['username'] ?></span>
            <?php endif ?>

            <!-- Email -->
            <p class="login-userData p-email">Correo electrónico</p>
            <input
                type="email"
                name="email"
                value="<?= htmlspecialchars($email) ?>"
                class="login-input<?= inputClass('email', $errors) ?>"
            >
            <?php if (isset($errors['email'])): ?>
                <span class="field-error"><?= $errors['email'] ?></span>
            <?php endif ?>

            <!-- Contraseña -->
            <p class="login-userData p-password">Contraseña</p>
            <input
                type="password"
                name="password"
                class="login-input input-password<?= inputClass('password', $errors) ?>"
            >
            <?php if (isset($errors['password'])): ?>
                <span class="field-error"><?= $errors['password'] ?></span>
            <?php endif ?>

            <!-- Repetir contraseña -->
            <p class="login-userData p-password">Repetir contraseña</p>
            <input
                type="password"
                name="password_confirm"
                class="login-input input-password<?= inputClass('password_confirm', $errors) ?>"
            >
            <?php if (isset($errors['password_confirm'])): ?>
                <span class="field-error"><?= $errors['password_confirm'] ?></span>
            <?php endif ?>

            <button type="submit" class="login-button">Continuar</button>
        </form>

        <p class="signup-link sl1">
            ¿Ya tienes una cuenta?<br>
            <a class="signup-link sl2" href="login.php">Iniciar Sesión</a>
        </p>
    </div>
</body>
</html>