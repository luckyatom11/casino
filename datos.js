const juegos = [
    {
        id: 1,
        titulo: "La Falacia del Jugador",
        descripcion: "¿Crees que después de muchas caras es más probable que salga cruz? Pon a prueba tus creencias estadísticas.",
        ruta: "la_falacia_del_jugador/index.html",
        imagen: "moneda.jpg",
        color: "#2ecc71"
    },
    {
        id: 2,
        titulo: "La Ruleta del Casino",
        descripcion: "¿Realmente puedes ganarle al casino? Apuesta tus fichas y descubre por qué la casa siempre tiene la ventaja.",
        ruta: "Puedes_ganarle_al_cacino/index.html",
        imagen: "ruleta.jpg",
        color: "#ffd700"
    },
    {
        id: 3,
        titulo: "La carta que nunca sale",
        descripcion: "Si una carta no ha salido en mucho tiempo, ¿es más probable que salga ahora? El mazo no tiene memoria.",
        ruta: "juego_3_cartas/index.html",
        imagen: "tombola.jpg",
        color: "#3498db"
    },
    {
        id: 4,
        titulo: "Contagio en el salón",
        descripcion: "Simula cómo se propaga un virus. ¿Es azar puro o depende del contacto y la probabilidad?",
        ruta: "juego_4_contagio/index.html",
        imagen: "contagio_en_el_salon.png",
        color: "#9b59b6"
    },
    {
        id: 5,
        titulo: "La Tómbola de la Suerte",
        descripcion: "¿Mejorará tu suerte con cada intento? Descubre la realidad detrás de la persistencia.",
        ruta: "juego5/tombola-web/index.html",
        imagen: "tombola2.jpg",
        color: "#e74c3c"
    },
    {
        id: 6,
        titulo: "Loot Box Simulator",
        descripcion: "El negocio de las cajas de botín. ¿Cuántas necesitas para ese objeto legendario?",
        ruta: "juego_6_lootboxes/index.html",
        imagen: "lookbox.jpg",
        color: "#f1c40f"
    },
    {
        id: 7,
        titulo: "¿Qué número saldrá?",
        descripcion: "Busca patrones en los números. Spoiler: los patrones son una ilusión de nuestro cerebro.",
        ruta: "juego_7_patrones/index.html",
        imagen: "que_numero_saldra.jpg",
        color: "#1abc9c"
    },
    {
        id: 8,
        titulo: "Ilusión de Precisión",
        descripcion: "Tragamonedas diseñada para hacerte sentir que 'casi ganas'. ¿Realmente estuviste cerca?",
        ruta: "juego_8_tragamonedas/index.html",
        imagen: "tragamonedas.jpg",
        color: "#e67e22"
    }
];

function renderizarMenu() {
    const contenedor = document.getElementById('menu-juegos');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    juegos.forEach(juego => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.style.borderColor = juego.color;
        
        card.innerHTML = `
            <img src="${juego.imagen}" alt="${juego.titulo}" onerror="this.src='https://via.placeholder.com/300x200?text=Casino'">
            <div class="card-content">
                <h3>${juego.titulo}</h3>
                <p>${juego.descripcion}</p>
                <button onclick="abrirJuego('${juego.ruta}')">Jugar Ahora</button>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

function abrirJuego(ruta) {
    window.location.href = ruta;
}

document.addEventListener('DOMContentLoaded', renderizarMenu);
