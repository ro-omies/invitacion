const start = document.getElementById("start");
const dialogue = document.getElementById("dialogue");
const finalScreen = document.getElementById("final");

const textBox = document.getElementById("dialogueText");
const nextBtn = document.getElementById("nextBtn");

const lines = [
    "Ho-Hola, soy yo... Ro",
    "Realmente esto sonará raro pero...",
    "Llevo tiempo pensando cómo hacer esto",
    "Así que pues, lo hice como mejor sé...",
    "¿Quieres tener una cita creativa conmigo?",
    "¿Cómo? ¿No sabes qué es una cita creativa?",
    "Pues... digamos que solo quiero dibujar contigo...",
    "Bueno... y otras cosas más...",
    "Entonces... ¿aceptas?",
];

let index = 0;
let charIndex = 0;
let typingSpeed = 35; // velocidad de la máquina de escribir
let isTyping = false;

// Función máquina de escribir
function typeLine() {
    isTyping = true;
    textBox.textContent = "";

    charIndex = 0;
    const line = lines[index];

    const typing = setInterval(() => {
        if (charIndex < line.length) {
            textBox.textContent += line.charAt(charIndex);
            charIndex++;
        } else {
            clearInterval(typing);
            isTyping = false;
        }
    }, typingSpeed);
}

// Inicio
document.getElementById("startBtn").onclick = () => {
    start.classList.add("hidden");
    dialogue.classList.remove("hidden");
    typeLine();
};

// Avanzar diálogo
nextBtn.onclick = () => {
    if (isTyping) return; // evita saltar mientras escribe

    index++;
    if (index < lines.length) {
        typeLine();
    } else {
        dialogue.classList.add("hidden");
        finalScreen.classList.remove("hidden");
    }
};

// ---- Cajita de mensaje personalizado ----
const customBox = document.getElementById('customMessageBox');
const userMessage = document.getElementById('userMessage');
const sendMessageBtn = document.getElementById('sendMessage');
const cancelMessageBtn = document.getElementById('cancelMessage');

// Función para mostrar la cajita
function showMessageBox(baseText) {
    customBox.classList.remove('hidden');
    userMessage.value = '';

    // Enviar
    sendMessageBtn.onclick = () => {
        const finalText = encodeURIComponent(baseText + " " + userMessage.value);
        window.open(`https://wa.me/5353850111?text=${finalText}`, '_blank');
        customBox.classList.add('hidden');
    };

    // Cancelar
    cancelMessageBtn.onclick = () => {
        customBox.classList.add('hidden');
    };
}

// Seleccionamos los enlaces
const dekuLink1 = document.querySelector('.deku-bubble');
const dekuLink2 = document.querySelector('.deku-bubble1');


// Función para mostrar la caja solo al tocar enlace
function showMessageBox(baseText) {
    customBox.classList.remove('hidden'); // Muestra la cajita
    userMessage.value = ''; // Limpia mensaje previo

    // Enviar
    sendMessageBtn.onclick = () => {
        const finalText = encodeURIComponent(baseText + " " + userMessage.value);
        window.open(`https://wa.me/5353850111?text=${finalText}`, '_blank');
        customBox.classList.add('hidden'); // Oculta cajita después de enviar
    };

    // Cancelar
    cancelMessageBtn.onclick = () => {
        customBox.classList.add('hidden'); // Oculta cajita
    };
}

// Vincular los enlaces con la cajita
dekuLink1.addEventListener('click', (e) => {
    e.preventDefault(); // Evita abrir WhatsApp directo
    showMessageBox(" ");
});

dekuLink2.addEventListener('click', (e) => {
    e.preventDefault();
    showMessageBox(" ");
});
