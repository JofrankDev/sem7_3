const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const musicaFondo = new Audio("ost.mp3"); // ruta de tu archivo
musicaFondo.loop = true;   // para que se repita
musicaFondo.volume = 0.5;  // volumen (0 a 1)
// Jugador
const jugador = {
    x: 100,
    y: 300,
    width: 30,
    height: 40,
    color: '#2ecc71',
    vx: 3,
    vy: 0,
    gravedad: 0.5,
    fuerzaSalto: -10,
    enElSuelo: false,
    escala: 1 // factor de escala
};

// Enemigo
const enemigo = {
    x: 400,
    y: 300,
    radius: 20,
    color: '#e74c3c',
    velocidad: 1.5
};

// Suelo
const sueloY = canvas.height - 50;

document.addEventListener("click", () => {
    musicaFondo.play();
}, { once: true }); // solo la primera vez
// Teclas
const teclas = {};
document.addEventListener('keydown', (e) => {
    teclas[e.key] = true;

    // Escalar al presionar "r"
    if (e.key === "r") {
        jugador.escala += 0.2; // se hace más grande
    }
});
document.addEventListener('keyup', (e) => teclas[e.key] = false);

// Movimiento IA enemigo
function moverIA(entidad, destino) {
    const dx = destino.x - entidad.x;
    const dy = destino.y - entidad.y;
    const distancia = Math.sqrt(dx * dx + dy * dy);

    if (distancia > 1) {
        entidad.x += (dx / distancia) * entidad.velocidad;
        entidad.y += (dy / distancia) * entidad.velocidad;
    }
}

// Movimiento del jugador
function moverJugador() {
    if (teclas["a"]) jugador.x -= jugador.vx;
    if (teclas["d"]) jugador.x += jugador.vx;

    // Salto
    if (teclas[" "] && jugador.enElSuelo) {
        jugador.vy = jugador.fuerzaSalto;
        jugador.enElSuelo = false;
    }

    // Gravedad
    jugador.vy += jugador.gravedad;
    jugador.y += jugador.vy;

    // Colisión con el suelo
    const alturaEscalada = jugador.height * jugador.escala;
    if (jugador.y + alturaEscalada >= sueloY) {
        jugador.y = sueloY - alturaEscalada;
        jugador.vy = 0;
        jugador.enElSuelo = true;
    }
}

// Dibuja al jugador con escala
function dibujarJugador() {
    ctx.fillStyle = jugador.color;
    ctx.fillRect(
        jugador.x,
        jugador.y,
        jugador.width * jugador.escala,
        jugador.height * jugador.escala
    );
}

// Dibuja al enemigo
function dibujarEnemigo() {
    ctx.beginPath();
    ctx.arc(enemigo.x, enemigo.y, enemigo.radius, 0, Math.PI * 2);
    ctx.fillStyle = enemigo.color;
    ctx.fill();
    ctx.closePath();
}

// Actualización
function actualizar() {
    moverJugador();
    moverIA(enemigo, { 
        x: jugador.x + (jugador.width * jugador.escala) / 2, 
        y: jugador.y + (jugador.height * jugador.escala) / 2 
    });
}

// Dibujar escena
function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Suelo
    ctx.fillStyle = "#95a5a6";
    ctx.fillRect(0, sueloY, canvas.width, canvas.height - sueloY);

    dibujarJugador();
    dibujarEnemigo();
}

// Loop principal
function loop() {
    actualizar();
    dibujar();
    requestAnimationFrame(loop);
}

loop();
