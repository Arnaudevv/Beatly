# Beatly 🎵

Beatly es un reproductor de música web de estilo minimalista inspirado en Spotify. Permite escuchar canciones, explorar artistas, gestionar playlists y crear una cuenta de usuario para guardar tus favoritos.

---

## ¿Qué incluye?

- Reproductor de música con cola de reproducción, bucle y favoritos
- Biblioteca de playlists con soporte drag & drop
- Registro e inicio de sesión de usuarios
- Menú de usuario con opción de cerrar sesión y borrar cuenta
- Diseño responsive adaptado a móvil y escritorio

---

## Requisitos

- [XAMPP](o cualquier entorno con Apache + PHP + MySQL)
- Navegador moderno (Chrome, Firefox, Edge...)
- Conexión a internet para cargar las fuentes de Google

---

## Cómo ejecutar el proyecto

**1. Coloca el proyecto en XAMPP**

Copia la carpeta del proyecto dentro de:
```
C:/xampp/htdocs/beatly/
```

**2. Importa la base de datos**

- Abre [phpMyAdmin](http://localhost/phpmyadmin)
- Haz clic en **Importar** (en la barra superior)
- Selecciona el archivo `database.sql` que se incluye en el proyecto
- Haz clic en **Continuar**

Esto creará automáticamente la base de datos `beatly` y la tabla de usuarios.

**3. Inicia los servicios**

Abre el **XAMPP Control Panel** y arranca:
- ✅ Apache
- ✅ MySQL

**4. Accede al proyecto**

Abre el navegador y entra en:
```
http://localhost/beatly
```

---

## Credenciales de base de datos

El archivo `db.php` usa la configuración por defecto de XAMPP:

| Campo    | Valor     |
|----------|-----------|
| Host     | localhost |
| Base de datos | beatly |
| Usuario  | root      |
| Contraseña | *(vacía)* |

Si tu configuración de MySQL es distinta, edita estos valores en `db.php`.

---

## Estructura de archivos

```
beatly/
├── audio/                        → Archivos de audio
├── Css/
│   ├── biblioteca.css            → Estilos de la biblioteca
│   ├── header.css                → Estilos del header y menú de usuario
│   ├── home.css                  → Estilos de la página principal
│   ├── login.css                 → Estilos de login y registro
│   ├── media_mobil_general.css   → Estilos responsive para móvil
│   └── reproductor.css           → Estilos del reproductor
├── img/
│   ├── body/                     → Imágenes del reproductor y biblioteca
│   ├── header/                   → Logo e iconos del header
│   └── login/                    → Imágenes de las páginas de acceso
├── database.sql                  → Script para crear la base de datos
├── db.php                        → Conexión a la base de datos
├── delete_account.php            → Borrado de cuenta
├── htaccess                      → Configuración del servidor Apache
├── index.php                     → Página principal del reproductor
├── login.php                     → Inicio de sesión
├── logout.php                    → Cierre de sesión
├── README.md                     → Este archivo
├── register.php                  → Registro de usuario
└── script.js                     → Lógica del reproductor
```