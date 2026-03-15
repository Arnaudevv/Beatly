/* -----------------------------------------------------
    1.1 BASE DE DATOS CANCIONES
   ----------------------------------------------------- */
const listaCanciones = [
    { id: 55, titulo: "Passionfruit", artista: "Drake", img: "img/body/home/singles/icon_single_46.jpg", audio: "audio/passionfruit.mp4" },
    { id: 12, titulo: "Save Your Tears", artista: "The Weeknd", img: "img/body/home/singles/icon_single_13.jpg", audio: "audio/save_your_tears.mp4" },
    { id: 30, titulo: "A Contraluz", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_25.jpg", audio: "audio/a_contraluz.mp4" },
    { id: 23, titulo: "Flashing Lights", artista: "Kanye West", img: "img/body/home/singles/icon_single_21.jpg", audio: "audio/flashing_lights.mp4" },
    { id: 77, titulo: "YO y TÚ", artista: "Quevedo", img: "img/body/home/singles/icon_single_63.jpg", audio: "audio/yo_y_tu.mp4" },
    { id: 4, titulo: "9472", artista: "Walls", img: "img/body/home/singles/icon_single_5.jpg", audio: "audio/9472.webm" },
    { id: 60, titulo: "On Melancholy Hill", artista: "Gorillaz", img: "img/body/home/singles/icon_single_50.jpg", audio: "audio/on_melancholy_hill.mp4" },
    { id: 40, titulo: "Scorsese Baby Daddy", artista: "SZA", img: "img/body/home/singles/icon_single_33.jpg", audio: "audio/scorsese_baby_daddy.mp4" },
    { id: 19, titulo: "Woods", artista: "Mac Miller", img: "img/body/home/singles/icon_single_18.jpg", audio: "audio/woods.mp4" },
    { id: 66, titulo: "Turn On The Lights", artista: "Future", img: "img/body/home/singles/icon_single_55.jpg", audio: "audio/turn_on_the_lights.mp4" },
    { id: 71, titulo: "Yonaguni", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_58.jpg", audio: "audio/yonaguni.mp4" },
    { id: 48, titulo: "Grenade", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_39.jpg", audio: "audio/grenade.mp4" },
    { id: 5, titulo: "Starboy", artista: "The Weeknd", img: "img/body/home/singles/icon_single_6.jpg", audio: "audio/starboy.mp4" },
    { id: 34, titulo: "Complicao", artista: "Walls", img: "img/body/home/singles/icon_single_28.jpg", audio: "audio/complicao.mp4" },
    { id: 52, titulo: "Life Is Good", artista: "Future - Drake", img: "img/body/home/singles/icon_single_43.jpg", audio: "audio/life_is_good.mp4" },
    { id: 25, titulo: "Power", artista: "Kanye West", img: "img/body/home/singles/icon_single_22.jpg", audio: "audio/power.mp4" },
    { id: 81, titulo: "Gran Via", artista: "Quevedo", img: "img/body/home/singles/icon_single_67.jpg", audio: "audio/gran_via.mp4" },
    { id: 14, titulo: "Can't Feel My Face", artista: "The Weeknd", img: "img/body/home/singles/icon_single_15.jpg", audio: "audio/can't_feel_my_face.mp4" },
    { id: 59, titulo: "Dare", artista: "Gorillaz", img: "img/body/home/singles/icon_single_49.jpg", audio: "audio/dare.mp4" },
    { id: 39, titulo: "Kill Bill", artista: "SZA", img: "img/body/home/singles/icon_single_7.jpg", audio: "audio/kill_bill.mp4" },
    { id: 8, titulo: "One Dance", artista: "Drake", img: "img/body/home/singles/icon_single_9.jpg", audio: "audio/one_dance.webm" },
    { id: 28, titulo: "Me Equivocaria Otra Vez", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_23.jpg", audio: "audio/me_equivocaria_otra_vez.mp4" },
    { id: 64, titulo: "Low Life", artista: "Future - The Weeknd", img: "img/body/home/singles/icon_single_54.jpg", audio: "audio/low_life.mp4" },
    { id: 74, titulo: "Mia", artista: "Bad Bunny - Drake", img: "img/body/home/singles/icon_single_61.jpg", audio: "audio/mia.mp4" },
    { id: 1, titulo: "Small Worlds", artista: "Mac Miller", img: "img/body/home/singles/icon_single_2.jpg", audio: "audio/small_worlds.webm" },
    { id: 46, titulo: "24K Magic", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_38.jpg", audio: "audio/24k_magic.webm"},
    { id: 36, titulo: "Mi Mejor Version", artista: "Walls", img: "img/body/home/singles/icon_single_30.jpg", audio: "audio/mi_mejor_version.mp4" },
    { id: 10, titulo: "WAIT FOR U", artista: "Future - Drake", img: "img/body/home/singles/icon_single_11.jpg", audio: "audio/wait_for_u.webm" },
    { id: 84, titulo: "Wanda", artista: "Quevedo", img: "img/body/home/singles/icon_single_68.jpg", audio: "audio/wanda.mp4" },
    { id: 22, titulo: "Through the Wire", artista: "Kanye West", img: "img/body/home/singles/icon_single_20.jpg", audio: "audio/through_the_wire.mp4" },
    { id: 58, titulo: "Clint Eastwood", artista: "Gorillaz", img: "img/body/home/singles/icon_single_48.jpg", audio: "audio/clint_eastwood.mp4" },
    { id: 67, titulo: "Mask Off", artista: "Future", img: "img/body/home/singles/icon_single_56.jpg", audio: "audio/mask_off.mp4" },
    { id: 43, titulo: "Drew Barrymore", artista: "SZA", img: "img/body/home/singles/icon_single_35.jpg", audio: "audio/drew_darrymore.mp4" },
    { id: 17, titulo: "Self Care", artista: "Mac Miller", img: "img/body/home/singles/icon_single_2.jpg", audio: "audio/self_care.mp4" },
    { id: 79, titulo: "Columbia", artista: "Quevedo", img: "img/body/home/singles/icon_single_65.jpg", audio: "audio/columbia.mp4" },
    { id: 32, titulo: "Antes De Que Cuente Diez", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_27.jpg", audio: "audio/antes_de_que_cuente_diez.mp4" },
    { id: 56, titulo: "Free Smoke", artista: "Drake", img: "img/body/home/singles/icon_single_46.jpg", audio: "audio/free_smoke.mp4" },
    { id: 0, titulo: "Blinding Lights", artista: "The Weeknd", img: "img/body/home/singles/icon_single_1.jpg", audio: "audio/blinding_lights.webm" },
    { id: 49, titulo: "When I Was Your Man", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_40.jpg", audio: "audio/when_i_was_your_man.mp4"},
    { id: 72, titulo: "DtMF", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_59.png", audio: "audio/dtmf.mp4" },
    { id: 86, titulo: "Rich Baby Daddy", artista: "Drake - SZA", img: "img/body/home/singles/icon_single_70.jpg", audio: "audio/rich_baby_daddy.mp4" },
    { id: 29, titulo: "Cada Vez Cadaver", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_24.jpg", audio: "audio/cada_vez_cadaver.mp4" },
    { id: 61, titulo: "Dirty Harry", artista: "Gorillaz", img: "img/body/home/singles/icon_single_51.jpg", audio: "audio/dirty_harry.mp4" },
    { id: 16, titulo: "False Alarm", artista: "The Weeknd", img: "img/body/home/singles/icon_single_17.jpg", audio: "audio/false_alarm.mp4" },
    { id: 85, titulo: "Sin Señal", artista: "Quevedo", img: "img/body/home/singles/icon_single_69.jpg", audio: "audio/sin_señal.mp4" },
    { id: 37, titulo: "Noches A Medias", artista: "Walls", img: "img/body/home/singles/icon_single_31.jpg", audio: "audio/noches_a_medias.mp4" },
    { id: 53, titulo: "Headlines", artista: "Drake", img: "img/body/home/singles/icon_single_44.jpg", audio: "audio/headlines.mp4" },
    { id: 26, titulo: "Hell Of a Life", artista: "Kanye West", img: "img/body/home/singles/icon_single_22.jpg", audio: "audio/hell_of_a_life.mp4" },
    { id: 44, titulo: "Luther", artista: "SZA", img: "img/body/home/singles/icon_single_36.jpg", audio: "audio/luther.webm" },
    { id: 6, titulo: "Snooze", artista: "SZA", img: "img/body/home/singles/icon_single_7.jpg", audio: "audio/snooze.webm" },
    { id: 75, titulo: "Booker T", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_62.jpg", audio: "audio/booker_t.mp4" },
    { id: 18, titulo: "Good News", artista: "Mac Miller", img: "img/body/home/singles/icon_single_18.jpg", audio: "audio/good_news.webm" },
    { id: 33, titulo: "En Dos", artista: "Walls", img: "img/body/home/singles/icon_single_28.jpg", audio: "audio/en_dos.mp4" },
    { id: 69, titulo: "712PM", artista: "Future", img: "img/body/home/singles/icon_single_11.jpg", audio: "audio/712pm.mp4" },
    { id: 2, titulo: "Bound 2", artista: "Kanye West", img: "img/body/home/singles/icon_single_3.jpg", audio: "audio/bound_2.webm" },
    { id: 82, titulo: "Buenas Noches", artista: "Quevedo", img: "img/body/home/singles/icon_single_67.jpg", audio: "audio/buenas_noches.mp4" },
    { id: 51, titulo: "Just The Way You Are", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_42.jpg", audio: "audio/just_the_way_you_are.webm"},
    { id: 13, titulo: "Die For You", artista: "The Weeknd", img: "img/body/home/singles/icon_single_14.jpg", audio: "audio/die_for_you.mp4" },
    { id: 31, titulo: "Entre La Espada Y La Pared", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_26.jpg", audio: "audio/entre_la_espada_y_la_pared.mp4" },
    { id: 63, titulo: "Tomorrow Comes Today", artista: "Gorillaz", img: "img/body/home/singles/icon_single_53.jpg", audio: "audio/tomorrow_comes_today.mp4" },
    { id: 9, titulo: "Feel Good Inc.", artista: "Gorillaz", img: "img/body/home/singles/icon_single_10.jpg", audio: "audio/feel_good_inc.webm" },
    { id: 54, titulo: "God's Plan", artista: "Drake", img: "img/body/home/singles/icon_single_45.jpg", audio: "audio/god's_plan.mp4" },
    { id: 80, titulo: "Vista Al Mar", artista: "Quevedo", img: "img/body/home/singles/icon_single_66.jpg", audio: "audio/vista_al_mar.mp4" },
    { id: 41, titulo: "Saturn", artista: "SZA", img: "img/body/home/singles/icon_single_33.jpg", audio: "audio/saturn.mp4" },
    { id: 20, titulo: "Surf", artista: "Mac Miller", img: "img/body/home/singles/icon_single_18.jpg", audio: "audio/surf.webm" },
    { id: 70, titulo: "Puffin On Zootiez", artista: "Future", img: "img/body/home/singles/icon_single_11.jpg", audio: "audio/puffin_on_zootiez.mp4" },
    { id: 47, titulo: "That's What I Like", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_38.jpg", audio: "audio/that's_what_i_like.mp4"},
    { id: 11, titulo: "A Tu Merced", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_12.jpg", audio: "audio/a_tu_merced.webm" },
    { id: 65, titulo: "The Way Things Going", artista: "Future", img: "img/body/home/singles/icon_single_11.jpg", audio: "audio/the_way_things_going.mp4" },
    { id: 27, titulo: "Good Morning", artista: "Kanye West", img: "img/body/home/singles/icon_single_21.jpg", audio: "audio/good_morning.mp4" },
    { id: 38, titulo: "¿Cuántas penas vale tu amor?", artista: "Walls", img: "img/body/home/singles/icon_single_32.jpg", audio: "audio/cuantas_penas_vale_tu_amor.mp4" },
    { id: 57, titulo: "Summer Sixteen", artista: "Drake", img: "img/body/home/singles/icon_single_47.jpg", audio: "audio/summer_sixteen.mp4" },
    { id: 78, titulo: "QUEVEDO || BZRP Session", artista: "Quevedo", img: "img/body/home/singles/icon_single_64.jpg", audio: "audio/quevedo_bzrp_session.mp4" },
    { id: 3, titulo: "La Casa por el Tejado", artista: "Fito y Fitipaldis", img: "img/body/home/singles/icon_single_4.jpg", audio: "audio/la_casa_por_el_tejado.webm" },
    { id: 42, titulo: "All The Stars", artista: "SZA", img: "img/body/home/singles/icon_single_34.jpg", audio: "audio/all_the_stars.mp4" },
    { id: 21, titulo: "100 Grandkids", artista: "Mac Miller", img: "img/body/home/singles/icon_single_19.jpg", audio: "audio/100_grandkids.mp4" },
    { id: 68, titulo: "Too Comfortable", artista: "Future", img: "img/body/home/singles/icon_single_57.jpg", audio: "audio/too_comfortable.mp4" },
    { id: 50, titulo: "The Lazy Song", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_41.jpg", audio: "audio/the_lazy_song.mp4"},
    { id: 73, titulo: "Otra Noche En Miami", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_60.jpg", audio: "audio/otra_noche_en_miami.mp4" },
    { id: 87, titulo: "Crew Love", artista: "Drake - The Weeknd", img: "img/body/home/singles/icon_single_44.jpg", audio: "audio/crew_love.mp4" },
    { id: 35, titulo: "Mi Nena", artista: "Walls", img: "img/body/home/singles/icon_single_29.jpg", audio: "audio/mi_nena.mp4" },
    { id: 15, titulo: "Reminder", artista: "The Weeknd", img: "img/body/home/singles/icon_single_16.jpg", audio: "audio/reminder.mp4" },
    { id: 62, titulo: "Rock The House", artista: "Gorillaz", img: "img/body/home/singles/icon_single_52.jpg", audio: "audio/rock_the_house.mp4" },
    { id: 24, titulo: "All Of The Lights", artista: "Kanye West", img: "img/body/home/singles/icon_single_22.jpg", audio: "audio/all_of_the_lights.mp4" },
    { id: 83, titulo: "Me Falta Algo", artista: "Quevedo", img: "img/body/home/singles/icon_single_68.jpg", audio: "audio/me_falta_algo.mp4" },
    { id: 7, titulo: "Nothin' on You", artista: "Bruno Mars", img: "img/body/home/singles/icon_single_8.jpg", audio: "audio/nothin_on_you.webm" },
    { id: 76, titulo: "NUEVAYoL", artista: "Bad Bunny", img: "img/body/home/singles/icon_single_59.png", audio: "audio/nuevayol.mp4" }
];

/* -----------------------------------------------------
    1.2 BASE DE DATOS ARTISTAS
----------------------------------------------------- */
const listaArtistas = [
    { nombre: "The Weeknd", img: "img/body/home/artistas/icon_artista_1.jpg" },
    { nombre: "Mac Miller", img: "img/body/home/artistas/icon_artista_2.jpg" },
    { nombre: "Kanye West", img: "img/body/home/artistas/icon_artista_3.jpg" },
    { nombre: "Fito y Fitipaldis", img: "img/body/home/artistas/icon_artista_4.jpg" },
    { nombre: "Walls", img: "img/body/home/artistas/icon_artista_5.jpg" },
    { nombre: "SZA", img: "img/body/home/artistas/icon_artista_6.jpg" },
    { nombre: "Bruno Mars", img: "img/body/home/artistas/icon_artista_7.jpg" },
    { nombre: "Drake", img: "img/body/home/artistas/icon_artista_9.jpg" },
    { nombre: "Gorillaz", img: "img/body/home/artistas/icon_artista_10.jpg" },
    { nombre: "Future", img: "img/body/home/artistas/icon_artista_11.png" },
    { nombre: "Bad Bunny", img: "img/body/home/artistas/icon_artista_12.jpg" },
    { nombre: "Quevedo", img: "img/body/home/artistas/icon_artista_13.jpg" }
];

let listaPlaylists = [];
let cancionActual = null;
let cancionesFavoritas = []; 
let colaActual = []; 
let indiceCola = 0;
let nombreContextoCola = ""; 
let playlistReproduciendoseId = null;

/* -----------------------------------------------------
    2. ELEMENTOS DEL DOM
   ----------------------------------------------------- */
const contenedorSingles = document.querySelector('.div_singles');
const contenedorArtistas = document.querySelector('.div_artistas');
const listaPlaylistsContainer = document.getElementById('lista_playlists_container');
const btnCrearPlaylist = document.getElementById('btn_crear_playlist');
const asideBiblioteca = document.querySelector('.biblioteca');
const inputBibliotecaToggle = document.getElementById('input_biblioteca');
const btnFavoritos = document.getElementById("favoritos_playlist")

// Reproductor
const reproductorAudio = new Audio();
const repImg = document.querySelector('.img_single_reproductor');
const repTitulo = document.querySelector('.song_name_reproductor');
const repArtista = document.querySelector('.artist_name_reproductor');
const btnPlayPauseCheckbox = document.getElementById('play_pause');
const btnFavToggle = document.getElementById('fav_toggle');
const btnBucleToggle = document.getElementById('bucle_toggle');
const seekBar = document.querySelector('.seek_bar');
const currentTimeText = document.getElementById('current_music_time');
const totalTimeText = document.getElementById('total_music_time');

// Botones Prev/Next
const btnPrev = document.querySelector('.icon_prev').parentNode;
const btnNext = document.querySelector('.icon_next').parentNode;

// --- Elementos de la Cola ---
const tituloColaDOM = document.getElementById('titulo_cola');
const carruselColaDOM = document.getElementById('carrusel_cola');

// Elementos header / home / buscador
const mainHome = document.querySelector('main.home');
const buscadorInput = document.querySelector('.escribir_buscador');
const singlesTituloP = document.querySelector('.singles_titulo');
const artistasTituloP = document.querySelector('.artistas_titulo');
const btnHome = document.querySelector('.btn_home');

/* -----------------------------------------------------
    3. DESPLIEGUE SUAVE BIBLIOTECA (TRANSICIÓN)
   ----------------------------------------------------- */
if (inputBibliotecaToggle) {
    inputBibliotecaToggle.addEventListener('change', function() {
        if (this.checked) {
            asideBiblioteca.style.width = "275px";
        } else {
            asideBiblioteca.style.width = "0px";
        }
    });
}

/* -----------------------------------------------------
    4. LOGICA DE SINGLES Y ARTISTAS (DRAG & CONTEXTO)
   ----------------------------------------------------- */
function cargarCancionesEnPantalla() {
    if (!contenedorSingles) return;
    contenedorSingles.innerHTML = ''; 

    listaCanciones.forEach(cancion => {
        const divSingle = document.createElement('div');
        divSingle.classList.add('single');
        divSingle.setAttribute('draggable', 'true');
        
        divSingle.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData("text/plain", cancion.id);
        });

        divSingle.innerHTML = `
            <button class="btn_single">
                <img class="icon_single" src="${cancion.img}" alt="${cancion.titulo}">
                <img class="icon_single_toggle" src="img/body/home/singles/icon_single_toggle.png">
            </button>
            <div class="div_single_artista_name">
                <p class="single_name">${cancion.titulo}</p>
                <p class="artista_single_name">${cancion.artista}</p>
            </div>
        `;

        divSingle.querySelector('.btn_single').addEventListener('click', () => {
            // Al reproducir desde un single/artista, quitamos cualquier distintivo de playlist
            playlistReproduciendoseId = null;
            actualizarBiblioteca();
            configurarColaPorArtista(cancion);
        });
        contenedorSingles.appendChild(divSingle);
    });
}

// --- Generador De Artistas ---
function cargarArtistasEnPantalla() {
    if (!contenedorArtistas) return;
    contenedorArtistas.innerHTML = '';

    listaArtistas.forEach(artista => {
        const divArtista = document.createElement('div');
        divArtista.classList.add('artista');
        
        divArtista.innerHTML = `
            <button class="btn_artista"><img class="icon_artista" src="${artista.img}"></button>
            <div class="div_artista_name">
                <p class="single_name">${artista.nombre}</p>
            </div>
        `;
        
        // Al hacer clic, buscamos la primera canción de este artista y activamos su radio
        divArtista.querySelector('.btn_artista').addEventListener('click', () => {
            // Quitamos distintivo de playlist porque es radio por artista
            playlistReproduciendoseId = null;
            actualizarBiblioteca();

            const cancionDeArtista = listaCanciones.find(c => c.artista.includes(artista.nombre));
            if (cancionDeArtista) {
                configurarColaPorArtista(cancionDeArtista);
            } else {
                console.log("No hay canciones disponibles para " + artista.nombre);
            }
        });

        contenedorArtistas.appendChild(divArtista);
    });
}

// Lógica para crear cola basada en Artista (desde Home)
function configurarColaPorArtista(cancionInicial) {
    const artistaPrincipal = cancionInicial.artista.split('-')[0].trim(); 
    const cancionesArtista = listaCanciones.filter(c => c.artista.includes(artistaPrincipal));
    const idsCola = cancionesArtista.map(c => c.id);
    nombreContextoCola = `Musica de ${artistaPrincipal}`;
    iniciarCola(idsCola, cancionInicial.id, nombreContextoCola);
}

/* -----------------------------------------------------
    5. BIBLIOTECA Y PLAYLISTS (DROP & CONTEXTO PLAYLIST)
   ----------------------------------------------------- */
btnCrearPlaylist.addEventListener('click', () => {
    const nueva = { id: Date.now(), nombre: "Playlist", cancionesIds: [] };
    listaPlaylists.push(nueva);
    actualizarBiblioteca();
});

if (btnFavoritos) {
    btnFavoritos.addEventListener('click', () => {
        // Al clicar favoritos, lo convertimos en cola reproducible
        if (cancionesFavoritas.length > 0) {
            // Quitamos distintivo de playlist: favoritos no es una playlist del listado
            playlistReproduciendoseId = null;
            actualizarBiblioteca();

            iniciarCola(cancionesFavoritas, cancionesFavoritas[0], "Favoritos");
        } else {
            alert("No tienes favoritos aún.");
        }
    });
}

function actualizarBiblioteca() {
    if (!listaPlaylistsContainer) return;
    listaPlaylistsContainer.innerHTML = ''; 

    const divWrapper = document.createElement('div');
    divWrapper.classList.add('wrapper_playlists_nuevas');

    listaPlaylists.forEach(playlist => {
        const div = document.createElement('div');
        div.classList.add('playlist_item');

        // Distintivo visual: si esta playlist es la que se está reproduciendo, borde blanco
        if (playlistReproduciendoseId !== null && playlist.id === playlistReproduciendoseId) {
            div.style.border = "1px solid white";
            div.style.boxShadow = "0 0 6px rgba(255, 255, 255, 0.8)";

        } else {
            // dejar al CSS por defecto si no es la activa
            div.style.backgroundColor = "";
        }

        let foto = "img/body/biblioteca/icon_pred_playlist.png"; 
        if (playlist.cancionesIds.length > 0) {
            const c = listaCanciones.find(item => item.id == playlist.cancionesIds[0]);
            if (c) foto = c.img;
        }

        div.innerHTML = `
            <img src="${foto}" alt="Cover">
            <span class="playlist_nombre">${playlist.nombre}</span>
        `;

        // Evento para renombrar Playlists
        div.addEventListener('dblclick', (e) => {
            e.stopPropagation(); // Evitar que reproduzca al renombrar
            const n = prompt("Nombre:", playlist.nombre);
            if (n) { playlist.nombre = n; actualizarBiblioteca(); }
        });

        // Evento Click -> Reproducir Playlist entera
        div.addEventListener('click', () => {
            if (playlist.cancionesIds.length > 0) {
                // Guardamos que es esta playlist la que se reproduce
                playlistReproduciendoseId = playlist.id;
                iniciarCola(playlist.cancionesIds, playlist.cancionesIds[0], playlist.nombre);
                // Actualizamos la biblioteca
                actualizarBiblioteca();
            } else {
                alert("Esta playlist está vacía");
            }
        });

        // Eventos Drag & Drop
        div.addEventListener('dragover', (e) => { e.preventDefault(); div.classList.add('playlist_hover'); });
        div.addEventListener('dragleave', () => div.classList.remove('playlist_hover'));
        div.addEventListener('drop', (e) => {
            e.preventDefault();
            div.classList.remove('playlist_hover');
            const id = e.dataTransfer.getData("text/plain");
            if (!playlist.cancionesIds.includes(parseInt(id))) {
                playlist.cancionesIds.push(parseInt(id));
                actualizarBiblioteca();
            }
        });

        divWrapper.appendChild(div);
    });

    listaPlaylistsContainer.appendChild(divWrapper);
    attachCarouselEffectToWrapper(divWrapper);
}


/* -----------------------------------------------------
    6. GESTIÓN DE COLA Y REPRODUCCIÓN (CORE)
   ----------------------------------------------------- */

// Función maestra para setear una nueva cola y tocar
function iniciarCola(arrayIds, idInicial, tituloContexto) {
    colaActual = arrayIds;
    nombreContextoCola = tituloContexto;
    renderizarCarruselCola();
    // Reproducir la canción solicitada
    reproducir(idInicial);
}

// Renderizar el HTML del carrusel inferior
function renderizarCarruselCola() {
    if (!carruselColaDOM || !tituloColaDOM) return;

    tituloColaDOM.textContent = nombreContextoCola;
    carruselColaDOM.innerHTML = '';

    colaActual.forEach((id, index) => {
        const c = listaCanciones.find(item => item.id === id);
        if (!c) return;

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cola_item');
        if (c.id === cancionActual) itemDiv.classList.add('active');

        itemDiv.innerHTML = `
            <img src="${c.img}" loading="lazy">
            <div class="cola_item_info">
                <span class="cola_item_titulo">${c.titulo}</span>
                <span class="cola_item_artista">${c.artista}</span>
            </div>
        `;

        // Clicar en un item de la cola salta a esa canción
        itemDiv.addEventListener('click', () => {
            reproducir(c.id);
        });

        carruselColaDOM.appendChild(itemDiv);
    });
}

function actualizarEstadoVisualCola() {
    if (!carruselColaDOM) return;
    
    // Quitamos active anterior
    const items = carruselColaDOM.querySelectorAll('.cola_item');
    items.forEach(i => i.classList.remove('active'));

    // Buscamos el indice actual en la cola
    const index = colaActual.indexOf(cancionActual);
    if (index !== -1 && items[index]) {
    items[index].classList.add('active');

    // Calculamos la posición para centrar el elemento SOLO dentro del carrusel
    // offsetTop nos da la distancia desde el borde superior del carrusel
    const itemTop = items[index].offsetTop;
    const itemHeight = items[index].offsetHeight;
    const containerHeight = carruselColaDOM.clientHeight;

    carruselColaDOM.scrollTo({
        top: itemTop - (containerHeight / 2) + (itemHeight / 2),
        behavior: 'smooth'
    });
}
}

function reproducir(id) {
    const c = listaCanciones.find(item => item.id === id);
    if (!c) return;

    if (cancionActual === id) {
        if (reproductorAudio.paused) {
            reproductorAudio.play();
            btnPlayPauseCheckbox.checked = true;
        } else {
            reproductorAudio.pause();
            btnPlayPauseCheckbox.checked = false;
        }
        return; 
    }
    
    // Carga nueva canción
    cancionActual = id;
    indiceCola = colaActual.indexOf(id); 
    
    repImg.src = c.img;
    repTitulo.textContent = c.titulo;
    repArtista.textContent = c.artista;
    reproductorAudio.src = c.audio;
    
    reproductorAudio.play()
        .then(() => { btnPlayPauseCheckbox.checked = true; })
        .catch(e => console.error("Error play:", e));

    if (btnFavToggle) {
        btnFavToggle.checked = cancionesFavoritas.includes(id);
    }

    // Actualizamos el carrusel para mostrar quién está active
    actualizarEstadoVisualCola();
}

// --- CONTROL NEXT / PREV / ENDED ---

// Evento automático al terminar canción
reproductorAudio.addEventListener('ended', () => {
    if (!reproductorAudio.loop) {
        reproducirSiguiente();
    }
});

function reproducirSiguiente() {
    if (colaActual.length === 0) return;
    
    let nuevoIndice = indiceCola + 1;
    if (nuevoIndice >= colaActual.length) {
        nuevoIndice = 0; 
    }
    reproducir(colaActual[nuevoIndice]);
}

function reproducirAnterior() {
    if (colaActual.length === 0) return;
    
    // Si lleva más de 5 segundos sonando, volver al inicio de la canción
    if (reproductorAudio.currentTime > 5) {
        reproductorAudio.currentTime = 0;
        return;
    }

    let nuevoIndice = indiceCola - 1;
    if (nuevoIndice < 0) {
        nuevoIndice = colaActual.length - 1; 
    }
    reproducir(colaActual[nuevoIndice]);
}

btnNext.addEventListener('click', reproducirSiguiente);
btnPrev.addEventListener('click', reproducirAnterior);


/* -----------------------------------------------------
    7. FUNCIONES DEL REPRODUCTOR (RESTO DE EVENTOS)
   ----------------------------------------------------- */
reproductorAudio.addEventListener('timeupdate', () => {
    if (!isNaN(reproductorAudio.duration)) {
        seekBar.value = (reproductorAudio.currentTime / reproductorAudio.duration) * 100;
        currentTimeText.textContent = formatearTiempo(reproductorAudio.currentTime);
    }
});

reproductorAudio.addEventListener('loadedmetadata', () => {
    totalTimeText.textContent = formatearTiempo(reproductorAudio.duration);
});

seekBar.addEventListener('change', () => {
    reproductorAudio.currentTime = (seekBar.value * reproductorAudio.duration) / 100;
});

btnPlayPauseCheckbox.addEventListener('change', function() {
    this.checked ? reproductorAudio.play() : reproductorAudio.pause();
});

if (btnFavToggle) {
    btnFavToggle.addEventListener('change', function() {
        if (cancionActual === null) return;
        if (this.checked) {
            if (!cancionesFavoritas.includes(cancionActual)) cancionesFavoritas.push(cancionActual);
        } else {
            const index = cancionesFavoritas.indexOf(cancionActual);
            if (index > -1) cancionesFavoritas.splice(index, 1);
        }
    });
}

if (btnBucleToggle) {
    btnBucleToggle.addEventListener('change', function() {
        reproductorAudio.loop = this.checked;
    });
}
/* --- Arrastrar Canción Desde el Reproductor --- */
if (repImg) {
    // Hacemos que la imagen del reproductor sea arrastrable
    repImg.setAttribute('draggable', 'true');

    // Al empezar a arrastrar, si hay una canción sonando, seteamos su ID
    repImg.addEventListener('dragstart', (e) => {
        if (cancionActual !== null && cancionActual !== undefined) {
            e.dataTransfer.setData("text/plain", cancionActual);
        } else {
            // Si no hay canción, evitamos el arrastre
            e.preventDefault();
        }
    });
}

// Formatear el tiempo de reproducción (segundos → mm:ss)

function formatearTiempo(s) {
    let min = Math.floor(s / 60);
    let sec = Math.floor(s % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

/* -----------------------------------------------------
    8. EFECTO CARROUSEL FOCAL (PLAYLISTS)
   ----------------------------------------------------- */
function attachCarouselEffectToWrapper(wrapper, opts = {}) {
    if (!wrapper) return;
    if (wrapper.dataset.carouselAttached === "1") return;
    wrapper.dataset.carouselAttached = "1";

    const minScale = opts.minScale ?? 0.86;
    const maxScale = opts.maxScale ?? 1;
    const minOpacity = opts.minOpacity ?? 0.55;
    const maxOpacity = opts.maxOpacity ?? 1;
    let ticking = false;

    function updateOnce() {
        const items = wrapper.querySelectorAll('.playlist_item');
        if (items.length === 0) return;
        const wrapperRect = wrapper.getBoundingClientRect();
        const centerY = wrapperRect.top + (wrapperRect.height / 9);
        const maxDist = wrapperRect.height / 2 + 1; 

        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const itemCenter = rect.top + (rect.height / 2);
            const dist = Math.abs(centerY - itemCenter);
            let t = dist / maxDist; 
            if (t > 1) t = 1;
            const ease = 1 - Math.pow(1 - t, 2); 
            const scale = maxScale - (maxScale - minScale) * ease;
            const opacity = maxOpacity - (maxOpacity - minOpacity) * ease;
            item.style.transform = `scale(${scale})`;
            item.style.opacity = opacity;
        });
        ticking = false;
    }

    function requestUpdateIfNeeded() {
        if (wrapper.scrollHeight <= wrapper.clientHeight) {
            const items = wrapper.querySelectorAll('.playlist_item');
            items.forEach(i => { i.style.transform = ''; i.style.opacity = ''; });
            return;
        }
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateOnce);
        }
    }
    wrapper.addEventListener('scroll', requestUpdateIfNeeded, { passive: true });
    window.addEventListener('resize', requestUpdateIfNeeded);
    requestUpdateIfNeeded();
}

// Inicialización
cargarCancionesEnPantalla();
cargarArtistasEnPantalla(); // <-- Inicializar artistas
actualizarBiblioteca();

/* -----------------------------------------------------
    9. BÚSQUEDA EN TIEMPO REAL
   ----------------------------------------------------- */

// Estado de búsqueda activa (si true -> estamos mostrando resultados filtrados)
let busquedaActiva = false;
let ultimoQuery = "";

// Mensaje "No se han mostrado resultados"
function crearNoResultadosDOM() {
    // Comprueba si ya existe
    if (!mainHome) return null;
    let existente = mainHome.querySelector('.no_resultados_busqueda');
    if (existente) return existente;

    const div = document.createElement('div');
    div.classList.add('no_resultados_busqueda');
        // Estilo 
        div.style.padding = "24px";
        div.style.textAlign = "center";
        div.style.width = "100%";
        div.style.boxSizing = "border-box";
        div.style.color = "#999";
        div.style.fontSize = "16px";
        div.style.userSelect = "none";
        div.style.fontFamily = "'Poppins', sans-serif";
        div.style.fontWeight = "600"; // 600 / 700 / 800 según qué tan grande lo quieras

        div.textContent = "No se han mostrado resultados";
        return div;
}

function mostrarNoResultados() {
    if (!mainHome) return;
    // Asegurar que no hay duplicados
    let existente = mainHome.querySelector('.no_resultados_busqueda');
    if (!existente) {
        const div = crearNoResultadosDOM();
        if (contenedorSingles && contenedorSingles.parentNode) {
            contenedorSingles.parentNode.insertBefore(div, contenedorSingles.nextSibling);
        } else {
            mainHome.appendChild(div);
        }
    }
}

function ocultarNoResultados() {
    if (!mainHome) return;
    const existente = mainHome.querySelector('.no_resultados_busqueda');
    if (existente) existente.remove();
}

// Muestra en pantalla los singles que coinciden con la búsqueda
function mostrarCancionesFiltradas(resultados) {
    if (!contenedorSingles) return;
    contenedorSingles.innerHTML = '';

    resultados.forEach(cancion => {
        const divSingle = document.createElement('div');
        divSingle.classList.add('single');
        divSingle.setAttribute('draggable', 'true');
        
        divSingle.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData("text/plain", cancion.id);
        });

        divSingle.innerHTML = `
            <button class="btn_single">
                <img class="icon_single" src="${cancion.img}" alt="${cancion.titulo}">
                <img class="icon_single_toggle" src="img/body/home/singles/icon_single_toggle.png">
            </button>
            <div class="div_single_artista_name">
                <p class="single_name">${cancion.titulo}</p>
                <p class="artista_single_name">${cancion.artista}</p>
            </div>
        `;

        divSingle.querySelector('.btn_single').addEventListener('click', () => {
            // Si clicas un single filtrado: quitamos distintivo de playlist (porque es selección por artista/single)
            playlistReproduciendoseId = null;
            actualizarBiblioteca();
            configurarColaPorArtista(cancion);
        });
        contenedorSingles.appendChild(divSingle);
    });
}

// Muestra en pantalla los artistas que coinciden con la búsqueda
function mostrarArtistasFiltrados(resultados) {
    if (!contenedorArtistas) return;
    contenedorArtistas.innerHTML = '';

    resultados.forEach(artista => {
        const divArtista = document.createElement('div');
        divArtista.classList.add('artista');
        
        divArtista.innerHTML = `
            <button class="btn_artista"><img class="icon_artista" src="${artista.img}"></button>
            <div class="div_artista_name">
                <p class="single_name">${artista.nombre}</p>
            </div>
        `;
        
        divArtista.querySelector('.btn_artista').addEventListener('click', () => {
            // Quitamos distintivo de playlist (porque es radio por artista)
            playlistReproduciendoseId = null;
            actualizarBiblioteca();

            const cancionDeArtista = listaCanciones.find(c => c.artista.includes(artista.nombre));
            if (cancionDeArtista) {
                configurarColaPorArtista(cancionDeArtista);
            } else {
                console.log("No hay canciones disponibles para " + artista.nombre);
            }
        });

        contenedorArtistas.appendChild(divArtista);
    });
}

// Función principal de búsqueda (subcadena, case-insensitive)
// Busca en títulos y artistas para singles, y en nombre para artistas
function ejecutarBusqueda(query) {
    const q = query.trim().toLowerCase();
    ultimoQuery = q;

    // Si el input está vacío: restauramos TODO automáticamente (según nueva petición)
    if (q.length === 0) {
        // Restaurar vista completa (misma que el botón Home)
        if (buscadorInput) buscadorInput.value = "";
        if (singlesTituloP) singlesTituloP.style.display = '';
        if (artistasTituloP) artistasTituloP.style.display = '';
        ocultarNoResultados();
        cargarCancionesEnPantalla();
        cargarArtistasEnPantalla();
        busquedaActiva = false;
        ultimoQuery = "";
        return;
    }

    // Filtrar canciones por título o artista que contenga q
    const cancionesFiltradas = listaCanciones.filter(c => {
        return c.titulo.toLowerCase().includes(q) || c.artista.toLowerCase().includes(q);
    });

    // Filtrar artistas por nombre que contenga q
    const artistasFiltrados = listaArtistas.filter(a => {
        return a.nombre.toLowerCase().includes(q);
    });

    // Pintamos resultados y ocultamos títulos (cuando hay búsqueda activa no debe verse 'Musica'/'Artistas')
    if (singlesTituloP) singlesTituloP.style.display = 'none';
    if (artistasTituloP) artistasTituloP.style.display = 'none';

    mostrarCancionesFiltradas(cancionesFiltradas);
    mostrarArtistasFiltrados(artistasFiltrados);

    // Si no hay resultados en ninguna de las dos listas, mostramos el mensaje
    if (cancionesFiltradas.length === 0 && artistasFiltrados.length === 0) {
        mostrarNoResultados();
    } else {
        ocultarNoResultados();
    }

    busquedaActiva = true;
}

// Listener en tiempo real letra por letra
if (buscadorInput) {
    buscadorInput.addEventListener('input', (e) => {
        const valor = e.target.value;
        ejecutarBusqueda(valor);
    });

    // También permitir que al presionar ESC se limpie y restaure (ux adicional, no cambia flujos)
    buscadorInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            buscadorInput.value = "";
            ejecutarBusqueda("");
        }
    });
}

// Home button: restaurar vista completa (mostrar TODO)
if (btnHome) {
    btnHome.addEventListener('click', () => {
        // Limpiamos el input de búsqueda
        if (buscadorInput) buscadorInput.value = "";

        // Restauramos títulos visibles
        if (singlesTituloP) singlesTituloP.style.display = '';
        if (artistasTituloP) artistasTituloP.style.display = '';

        // Ocultar mensaje de no resultados si existiera
        ocultarNoResultados();

        // Volvemos a pintar todo como al inicio
        cargarCancionesEnPantalla();
        cargarArtistasEnPantalla();
        busquedaActiva = false;
        ultimoQuery = "";
        // NOTE: no tocamos playlistReproduciendoseId aquí, porque si hay una playlist sonando
        // queremos seguir mostrando su distintivo rojo aunque el usuario vuelva a Home.
    });
}

/* =========== LOGIN PAGE ===========*/
// Permite ver la contraseña
function togglePassword() {
    const input = document.getElementById('togglePassword');
    input.type = input.type === "password" ? "text" : "password";
}