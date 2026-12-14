const weddingDate = new Date("2027-01-23T18:00:00+05:30"); // Update ceremony time when confirmed.
const $ = (id) => document.getElementById(id);

function updateCountdown() {
  const diff = weddingDate.getTime() - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = String(days).padStart(3,"0");
  $("hours").textContent = String(hours).padStart(2,"0");
  $("minutes").textContent = String(minutes).padStart(2,"0");
  $("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const envelopeIntro = $("envelopeIntro");
const envelopeButton = $("envelopeButton");
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeIntro.classList.add("opening");
  $("tapToOpen").textContent = "With love, Aditya & Family";
  window.setTimeout(() => {
    envelopeIntro.classList.add("dismissed");
    document.body.classList.add("invitation-opened");
  }, 2300);
}
envelopeButton.addEventListener("click", openEnvelope);

$("openInvite").addEventListener("click", () => {
  $("invitation").scrollIntoView({behavior:"smooth"});
});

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
