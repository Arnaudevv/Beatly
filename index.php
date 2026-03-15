<?php session_start(); ?>
<!DOCTYPE html>
<html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reproductor web de Beatly</title>
        <link rel="icon" type="image/png" href="img/header/Isotipo.png">
        <meta name="description" content="Tu música y tus álbumes, todo en un reproductor web elegante y fácil de usar.">
        <link rel="stylesheet" href="Css/header.css">
        <link rel="stylesheet" href="Css/reproductor.css">
        <link rel="stylesheet" href="Css/home.css">
        <link rel="stylesheet" href="Css/biblioteca.css">
        <link rel="stylesheet" href="Css/media_mobil_general.css">

        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    </head>
    <body class="body">
        <input type="checkbox" id="input_biblioteca" class="input_biblioteca">
        <header class="menu">
            <img src="img/header/Imagotipo.png" alt="logo" class="logo">
            <div class="objetos_menu">
                <label for="input_biblioteca" class="label_biblioteca"><img class="icon_biblioteca" alt="icon_biblioteca" src="img/header/icon_biblioteca.png">
                    <h2 class="h2_biblio">Biblioteca</h2>
                </label>
                <button class="btn_home"><img class="icon_home" alt="icon_home" src="img/header/icon_home.png">
                <h2 class="h2_home">Home</h2>
                </button>
                <div class="div_buscador">
                    <img class="icon_explorar" alt="icon_explorar" src="img/header/icon_explorar.png">
                    <form class="buscador" action="/buscar" method="get">
                        <input class="escribir_buscador" type="text" name="query" placeholder="Buscar...">
                    </form>
                </div>
            </div>

            <?php if (isset($_SESSION['user_id'])): ?>

                <!-- USUARIO LOGUEADO: checkbox + botón + dropdown -->
                <div class="user-wrapper">
                    <input type="checkbox" id="user-toggle" class="user-toggle">
                    <label for="user-toggle" class="user-btn">
                        <img class="icon-user" src="img/header/icon_user.png">
                    </label>
                    <div class="user-dropdown">
                        <img class="icon-user iu2" src="img/header/icon_user.png">
                        <h1 class="user-name"><?= htmlspecialchars($_SESSION['username']) ?></h1>
                        <a href="logout.php" class="logout">Cerrar sesión</a>

                        <!-- Checkbox que controla el slide de "Borrar cuenta" -->
                        <input type="checkbox" id="delete-toggle" class="delete-toggle">
                        <div class="delete-outer">
                            <div class="delete-slider">
                                <!-- Panel 1: botón "Borrar cuenta" -->
                                <label for="delete-toggle" class="delete-account">Borrar cuenta</label>
                                <!-- Panel 2: confirmación -->
                                <div class="delete-confirm-panel">
                                    <form action="delete_account.php" method="post">
                                        <button type="submit" class="btn-borrar">Borrar</button>
                                    </form>
                                    <label for="delete-toggle" class="btn-cancelar">Cancelar</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            <?php else: ?>
                <!-- SIN SESIÓN: botón de iniciar sesión (sin cambios) -->
                <button class="login-btn"><a href="login.php">Iniciar sesión</a></button>
            <?php endif ?>

        </header>
        <input type="checkbox" id="reproductor_fo_fullheight" class="reproductor_fo_fullheight">
        <div class="main_div">
            <aside class="biblioteca">
                <div class="header_biblioteca">
                    <h2 class="h2_biblioteca">Biblioteca</h2>
                    <button class="btn_crear_playlist" id="btn_crear_playlist">+</button>
                </div>
                <div class="playlist_favorito" id="favoritos_playlist">
                    <button class="playlist_btn" id="btn_favoritos" aria-label="Favoritos">
                        <div class="video_box">
                            <img src="img/body/biblioteca/icon_biblioteca_favs.gif" class="playlist_icon">
                        </div>
                    </button>
                    <span class="playlist_nombre">Favoritos</span>
                </div>
                <div id="lista_playlists_container"></div>
            </aside>
            <main class="home">
                <div class="div_contenido_singles">
                    <p class="singles_titulo">Musica</p>
                    <div class="div_singles">
                        
                    </div>
                </div>
                <div class="div_contenido_artistas">
                    <p class="artistas_titulo">Artistas</p>
                    <div class="div_artistas">
                        </div>
                </div>
            </main>
            <div class="reproductor">
                <div class="div_contenido_reproductor">
                    <div class="div_contingut_single_reproductor">
                        <img src="img/body/reproductor/portada_cancion_reproductor.png" class="img_single_reproductor" autoplay loop>
                            <div class="reproductor_names">
                                <p class="song_name_reproductor"></p>
                                <p class="artist_name_reproductor"></p>
                        </div>
                    </div>
                    <div class="div_music_options">
                        <div class="prev_play_next">
                            <input type="checkbox" id="bucle_toggle" class="bucle_input">
                            <label for="bucle_toggle" class="btn_bucle_label">
                                <img class="icon_bucle" src="img/body/reproductor/icon_rep_bucle.png" alt="Reproducir en bucle">
                                <img class="icon_bucled" src="img/body/reproductor/icon_rep_bucled.png" alt="En bucle">
                            </label>
                            <button><img class="icon_prev" src="img/body/reproductor/icon_prev.png"></button>
                            <input type="checkbox" id="play_pause" class="input_play_pause">
                            <label for="play_pause" class="play_pause_label">
                                <div class="div_play_pause_icons">
                                    <img class="icon_play" src="img/body/reproductor/icon_play.png">
                                    <img class="icon_pause" src="img/body/reproductor/icon_pause.png">
                                </div>
                            </label>
                            <button><img class="icon_next" src="img/body/reproductor/icon_next.png"></button>
                            <input type="checkbox" id="fav_toggle" class="fav_input">
                            <label for="fav_toggle" class="btn_fav_label">
                                <img class="icon_add_fav" src="img/body/reproductor/icon_add_fav.png" alt="Añadir a favoritos">
                                <img class="icon_fav" src="img/body/reproductor/icon_fav.png" alt="Es favorito">
                            </label>
                        </div>
                        <div class="div_progress_bar">
                            <span class="current_music_time" id="current_music_time">0:00</span>
                            <div class="song_slider"><input type="range" value="0" class="seek_bar"></div>
                            <span class="total_music_time" id="total_music_time">0:00</span>
                        </div>
                    </div>
                        <label for="reproductor_fo_fullheight" class="reproductor_fo_fullheight_label">
                            <img class="icon_reproductor_fo_fullheight_white" src="img/body/reproductor/icon_reproductor_to_fullheight_white.png" alt="Abrir reproductor">
                            <img class="icon_reproductor_fo_fullheight_red" src="img/body/reproductor/icon_reproductor_to_fullheight_red.png" alt="Abrir reproductor">
                        </label>  
                    <div class="cola_reproduccion">
                        <p class="titulo_cola" id="titulo_cola">Cola de reproducción</p>
                        <div class="carrusel_cola" id="carrusel_cola">
                            </div>
                    </div>
                </div>
            </div>
        </div>
        <script src="script.js"></script>
    </body>
</html>