// Obtener elementos del DOM
let timerDisplay = document.getElementById("timer");
let playBtn = document.getElementById("playBtn");
let stopBtn = document.getElementById("stopBtn");
let changeBgBtn = document.getElementById("changeBgBtn");
let minutesInput = document.getElementById("minutes"); // NUEVO
let secondsInput = document.getElementById("seconds");

// Definir variables
let timerId;
let totalSeconds = 0;
let originalSeconds = 0;
let isRunning = false;

// Inicializar funciones
updateDisplay();
cambiarFondo();

// Configurar eventos
playBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
changeBgBtn.addEventListener("click", cambiarFondo);
minutesInput.addEventListener("change", updateTotalSeconds); 
secondsInput.addEventListener("change", updateTotalSeconds);

// Definir y actualizar minutos y segundos
function updateTotalSeconds() {
  let minutes = parseInt(minutesInput.value) || 0;
  let seconds = parseInt(secondsInput.value) || 0;

  // Límite de 30 minutos y 59 segundos
  if (minutes > 30) minutes = 30;
  if (seconds > 59) seconds = 59;

  // Actualizar los valores en los inputs si el usuario se pasa
  minutesInput.value = minutes;
  secondsInput.value = seconds;

  totalSeconds = minutes * 60 + seconds;
  updateDisplay();
}

// Función sleep con timeout guardado
function sleep(ms) {
  return new Promise((resolve) => {
    timerId = setTimeout(resolve, ms);
  });
}

// Iniciar el temporizador
async function startTimer() {
  if (isRunning) return;

  const minutes = parseInt(minutesInput.value) || 0;
  const seconds = parseInt(secondsInput.value) || 0;

  // Guardar total original
  originalSeconds = minutes * 60 + seconds;
  totalSeconds = originalSeconds;

  isRunning = true;
  playBtn.disabled = true;
  timerDisplay.classList.remove("finished");

  while (totalSeconds > 0 && isRunning) {
    await sleep(1000);
    totalSeconds--;
    updateDisplay();
  }

  if (totalSeconds <= 0) {
    timerDisplay.textContent = "¡Tiempo!";
    timerDisplay.classList.add("finished");
  }

  isRunning = false;
  playBtn.disabled = false;
}

// Detener y reiniciar al tiempo original
function stopTimer() {
  clearTimeout(timerId);
  isRunning = false;
  playBtn.disabled = false;

  totalSeconds = originalSeconds;
  updateDisplay();

  if (timerDisplay.textContent !== "¡Tiempo!") {
    timerDisplay.classList.remove("finished");
  }
}

// Actualizar el display principal e inputs
function updateDisplay() {
  if (!timerDisplay.classList.contains("finished")) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;

    minutesInput.value = minutes;
    secondsInput.value = seconds;
  }
}

// Cambiar el fondo de pantalla
function cambiarFondo() {
  const randomId = Math.floor(Math.random() * 1000);
  const imageUrl = `https://cataas.com/cat?width=1920&${randomId}`;
  document.body.style.backgroundImage = `url(${imageUrl})`;
}
