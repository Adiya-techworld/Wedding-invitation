const weddingDate = new Date("2027-01-23T18:00:00+05:30"); // Update ceremony time when confirmed.
const $ = (id) => document.getElementById(id);

function updateCountdown() {
  const diff = weddingDate.getTime() - Date.now();
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => $(id).textContent = "00");
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = String(days).padStart(3, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Envelope opening animation
const envelopeIntro = $("envelopeIntro");
const envelopeButton = $("envelopeButton");
let envelopeOpened = false;
function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeIntro.classList.add("opening");
  $("tapToOpen").textContent = "Your invitation awaits…";
  window.setTimeout(() => {
    envelopeIntro.classList.add("dismissed");
    document.body.classList.add("invitation-opened");
  }, 2450);
}
envelopeButton.addEventListener("click", openEnvelope);

$("openInvite").addEventListener("click", () => {
  $("events").scrollIntoView({ behavior: "smooth" });
});

// Five-page horizontal event booklet. Navigation wraps around at both ends.
const eventTrack = $("eventTrack");
const eventSlides = Array.from(document.querySelectorAll(".event-slide"));
const eventDots = Array.from(document.querySelectorAll(".event-dot"));
let currentEvent = 0;
let audioContext = null;
let musicPlaying = false;
let melodyTimer = null;
let droneNodes = [];
let melodyStep = 0;
const eventTunes = [
  {root:146.83, notes:[293.66,349.23,392.00,440.00,392.00,349.23,329.63,293.66]},
  {root:130.81, notes:[261.63,329.63,392.00,440.00,392.00,329.63,293.66,261.63]},
  {root:164.81, notes:[329.63,392.00,440.00,493.88,440.00,392.00,369.99,329.63]},
  {root:146.83, notes:[293.66,369.99,440.00,493.88,440.00,369.99,349.23,293.66]},
  {root:174.61, notes:[349.23,392.00,440.00,523.25,493.88,440.00,392.00,349.23]}
];
function playMelodyNote(frequency) {
  if (!audioContext) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.95);
}
function stopEventTune() {
  if (melodyTimer) window.clearInterval(melodyTimer);
  melodyTimer = null;
  droneNodes.forEach(node => { try { node.stop(); } catch {} });
  droneNodes = [];
}
function setEventTune(index) {
  if (!audioContext || !musicPlaying) return;
  stopEventTune();
  const tune = eventTunes[index];
  const now = audioContext.currentTime;
  [tune.root / 2, tune.root * 0.75].forEach((frequency, i) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = i === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.value = i === 0 ? 0.018 : 0.008;
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    droneNodes.push(oscillator);
  });
  melodyStep = 0;
  playMelodyNote(tune.notes[melodyStep++]);
  melodyTimer = window.setInterval(() => {
    playMelodyNote(tune.notes[melodyStep % tune.notes.length]);
    melodyStep++;
  }, 720);
}
function showEvent(index) {
  currentEvent = (index + eventSlides.length) % eventSlides.length;
  
  eventTrack.style.transform = `translateX(-${currentEvent * 100}%)`;
  eventSlides.forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== currentEvent)));
  eventDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentEvent);
    if (i === currentEvent) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  $("eventCounter").textContent = `${String(currentEvent + 1).padStart(2, "0")} / 05`;
}
$("previousEvent").addEventListener("click", () => showEvent(currentEvent - 1));
$("nextEvent").addEventListener("click", () => showEvent(currentEvent + 1));
eventDots.forEach(dot => dot.addEventListener("click", () => showEvent(Number(dot.dataset.index))));

// Touch and pointer swipe support for phones, tablets and touch laptops.
const eventWindow = document.querySelector(".event-window");
let pointerStartX = null;
eventWindow.addEventListener("pointerdown", event => {
  pointerStartX = event.clientX;
});
eventWindow.addEventListener("pointerup", event => {
  if (pointerStartX === null) return;
  const delta = event.clientX - pointerStartX;
  if (Math.abs(delta) > 45) showEvent(currentEvent + (delta < 0 ? 1 : -1));
  pointerStartX = null;
});
eventWindow.addEventListener("pointercancel", () => { pointerStartX = null; });
document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showEvent(currentEvent + 1);
  if (event.key === "ArrowLeft") showEvent(currentEvent - 1);
});
showEvent(0);

// Custom wedding background music
const weddingAudio = $("weddingAudio");

$("musicToggle").addEventListener("click", async () => {
  if (weddingAudio.paused) {
    try {
      await weddingAudio.play();
      $("musicLabel").textContent = "Pause music";
      $("musicToggle").setAttribute("aria-pressed", "true");
    } catch (error) {
      $("musicLabel").textContent = "Tap to play";
      console.error("Unable to play wedding music:", error);
    }
  } else {
    weddingAudio.pause();
    $("musicLabel").textContent = "Play music";
    $("musicToggle").setAttribute("aria-pressed", "false");
  }
});
// Try to autoplay wedding music when the invitation opens
window.addEventListener("load", async () => {
  try {
    await weddingAudio.play();
    $("musicLabel").textContent = "Pause music";
    $("musicToggle").setAttribute("aria-pressed", "true");
  } catch (error) {
    $("musicLabel").textContent = "Play music";
  }
});
// Fallback: Start music on first user interaction if autoplay is blocked
document.addEventListener("click", async function startMusic() {
  if (weddingAudio.paused) {
    try {
      await weddingAudio.play();
      $("musicLabel").textContent = "Pause music";
      $("musicToggle").setAttribute("aria-pressed", "true");
    } catch (error) {
      console.error("Unable to play wedding music:", error);
    }
  }

  if (!weddingAudio.paused) {
    document.removeEventListener("click", startMusic);
  }
});
const petalContainer = document.querySelector(".petal-container");

if (petalContainer) {
  const petalCount = window.innerWidth < 600 ? 12 : 25;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (7 + Math.random() * 8) + "s";
    petal.style.animationDelay = (Math.random() * 10) + "s";
    petal.style.opacity = 0.4 + Math.random() * 0.5;
    petal.style.transform = `scale(${0.6 + Math.random() * 0.8})`;

    petalContainer.appendChild(petal);
  }
}
