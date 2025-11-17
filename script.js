const audio = document.getElementById("audio");
const btnPlay = document.getElementById("btnPlay");
const contenedor = document.getElementById("contenedorLetra");

// ==============================
//   EJEMPLO DE LÍNEAS + TIEMPOS
//   (TÚ reemplazas estos textos)
// ==============================

const letra = [
    { tiempo: 0, texto: "Niño - Milo J" },
    { tiempo: 24, texto: "Como estarán en la ensenada, El viejo Zeibal" },
    { tiempo: 31, texto: "Los jazmineros y orquídeas en flor" },
    { tiempo: 35, texto: "Donde cantó dulcemente el zorzal" },
    { tiempo: 40, texto: "Quiero volver a contemplarme" },
    { tiempo: 43, texto: "en tus ojos Kamba" },
    { tiempo: 46, texto: "Y que me beses como te besé" },
    { tiempo: 50, texto: "Bajo la sombra del jacarandá" },

    { tiempo: 56, texto: "Niño, apoyate en mis recuerdos" },
    { tiempo: 60, texto: "Intentá dormir en paz" },
    { tiempo: 63, texto: "Siento el peso en tu conciencia" },
    { tiempo: 65, texto: "Por el llanto de mamá" },
    { tiempo: 68, texto: "Vi que el miedo al abandono" },
    { tiempo: 71, texto: "no te deja respirar" },
    { tiempo: 74, texto: "Siento el nudo de tu panza" },
    { tiempo: 76, texto: "cuando te hablan de papá" },
    
    { tiempo: 82, texto: "Niño haz las paces con la vida" },
    { tiempo: 85, texto: "No es de piedra el pastizal" },
    { tiempo: 87, texto: "La nostalgia de tu antes" },
    { tiempo: 90, texto: "no te deja caminar" },
    { tiempo: 94, texto: "Quien mató tu sonrisita" },
    { tiempo: 96, texto: "de ilusión y de bondad" },
    { tiempo: 99, texto: "Sé que te queres dormir" },
    { tiempo: 102, texto: "pa' no volver a despertar" },

    { tiempo: 105, texto: "Amor no llores" },
    { tiempo: 111, texto: "Veo luz en tus males" },
    { tiempo: 116, texto: "Siguiéndote el corazón" },
    { tiempo: 118, texto: "Bailando en un canto de zorzales" },

    { tiempo: 128, texto: "Niño, soy un hombre con tristeza" },
    { tiempo: 132, texto: "Sé del peso en tu verdad" },
    { tiempo: 134, texto: "Escaparte por robar" },
    { tiempo: 136, texto: "porque robas para cenar" },
    { tiempo: 140, texto: "Ví tus dedos en el barro" },
    { tiempo: 143, texto: "con olor a libertad" },
    { tiempo: 146, texto: "Se que te queres dormir" },
    { tiempo: 149, texto: "pa' no volver a despertar" },

    { tiempo: 152, texto: "Por el mundo vas de pillo" },
    { tiempo: 154, texto: "Con alma de caramelo" },
    { tiempo: 157, texto: "Vi la vida en tus nudillos" },
    { tiempo: 159, texto: "Y su odio en tus hoyuelos" },
    { tiempo: 162, texto: "Le rezaste a unos amigos" },
    { tiempo: 165, texto: "Pues no todos van al cielo" },
    { tiempo: 167, texto: "Pero vos sos un grial" },

    { tiempo: 172, texto: "Amor no llores" },
    { tiempo: 178, texto: "Veo luz en tus males" },
    { tiempo: 183, texto: "Siguiéndote el corazón" },
    { tiempo: 185, texto: "Bailando en un canto de zorzales" },

    { tiempo: 190, texto: "Amor no llores" },
    { tiempo: 195, texto: "Veo luz en tus males" },
    { tiempo: 200, texto: "Siguiéndote el corazón" },
    
    { tiempo: 207, texto: "Hijo me robaron tus ojitos" },
    { tiempo: 210, texto: "Los momentos que perdí" },
    { tiempo: 213, texto: "Pedí tiempo a mi destino" },
    { tiempo: 216, texto: "y dijo hoy te toca a ti" },
    { tiempo: 219, texto: "Se que un día serás grande" },
    { tiempo: 221, texto: "Se que un día entenderás" },
    { tiempo: 224, texto: "Los consejos de tu viejo" },
    { tiempo: 226, texto: "estoy descansando en paz" }
];

// ==============================
let indice = 0;

// Crear visualmente cada línea
letra.forEach((lineaObj, i) => {
    const div = document.createElement("div");
    div.className = "linea";
    div.id = "linea-" + i;
    div.innerText = lineaObj.texto;
    contenedor.appendChild(div);
});

// Botón play
btnPlay.addEventListener("click", () => {
    audio.play();
});

// Evento que escucha el tiempo actual del audio
audio.ontimeupdate = () => {
    const tiempoActual = audio.currentTime;

    if (
        indice < letra.length - 1 &&
        tiempoActual >= letra[indice + 1].tiempo
    ) {
        indice++;
        actualizarLetra();
    }
};

// Resalta la línea actual + mueve carrusel
function actualizarLetra() {
    document.querySelectorAll(".linea").forEach((l) => {
        l.classList.remove("activa");
    });

    const lineaActual = document.getElementById("linea-" + indice);
    lineaActual.classList.add("activa");

    contenedor.scrollTo({
        top: lineaActual.offsetTop - 80,
        behavior: "smooth",
    });
}
