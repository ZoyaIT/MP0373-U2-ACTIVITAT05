// --- TASCA 1 ---

let clicEsquerra = 0;
let clicDret = 0;
let mouseOver = 0;
let tecles = 0;
let darreraTecla = "~";
let comptaG = 0;

const img = document.getElementById("escut");

// Evitar menú contextual per poder comptar clic dret
img.addEventListener("contextmenu", e => e.preventDefault());

// Clic esquerra
img.addEventListener("click", () => {
    clicEsquerra++;
    document.getElementById("vermell").textContent = clicEsquerra;
});

// Clic dret
img.addEventListener("mousedown", (e) => {
    if (e.button === 2) {
        clicDret++;
        document.getElementById("blau").textContent = clicDret;
    }
});

// Mouse over
img.addEventListener("mouseover", () => {
    mouseOver++;
    document.getElementById("verd").textContent = mouseOver;
});

// Tecles
document.addEventListener("keydown", (e) => {
    tecles++;
    darreraTecla = e.key;

    document.getElementById("taronja").textContent = tecles;
    document.getElementById("groc").textContent = darreraTecla;

    if (e.key.toLowerCase() === "g") {
        comptaG++;
        document.getElementById("lila").textContent = comptaG;
    }
});

// --- TASCA 2 ---

let contador = 0;

document.getElementById("crear").addEventListener("click", () => {

    for (let i = 0; i < 1; i++) {
        contador++;

        const li = document.createElement("li");
        li.classList.add("element");
        li.id = "element" + contador;
        li.textContent = `Este es el elemento ${contador} `;

        document.getElementById("llista").appendChild(li);
    }
});
