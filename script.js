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

// Background music: add assets/wedding-music.mp3 to enable playback.
const music = $("weddingMusic");
$("musicToggle").addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      $("musicLabel").textContent = "Pause music";
    } catch {
      $("musicLabel").textContent = "Add music file";
    }
  } else {
    music.pause();
    $("musicLabel").textContent = "Play music";
  }
});
