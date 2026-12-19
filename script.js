const modal = document.querySelector("#video-modal");
const modalTitle = document.querySelector("#modal-title");
const closeButton = document.querySelector(".modal-close");

document.querySelectorAll(".video-thumb").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modal.showModal();
  });
});

closeButton.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const gameArea = document.querySelector("#game-area");
const beat = document.querySelector("#beat");
const gameStart = document.querySelector("#game-start");
const gameScore = document.querySelector("#game-score");
const bestScore = document.querySelector("#best-score");
const gameTime = document.querySelector("#game-time");
const gameLevel = document.querySelector("#game-level");

let score = 0;
let remaining = 30;
let playing = false;
let timer = null;
let beatTimer = null;

let savedBest = Number(localStorage.getItem("thantrisBeatBest") || 0);
bestScore.textContent = savedBest;

function moveBeat() {
  const areaWidth = gameArea.clientWidth - 72;
  const areaHeight = gameArea.clientHeight - 72;
  beat.style.left = `${Math.random() * areaWidth + 12}px`;
  beat.style.top = `${Math.random() * areaHeight + 12}px`;
  beat.style.transform = `scale(${0.85 + Math.random() * 0.3})`;
}

function stopGame() {
  playing = false;
  clearInterval(timer);
  clearInterval(beatTimer);
  beat.classList.remove("active");
  gameStart.textContent = "Nochmal spielen";
  gameStart.disabled = false;
  gameTime.textContent = "Fertig!";

  if (score > savedBest) {
    localStorage.setItem("thantrisBeatBest", String(score));
    savedBest = score;
    bestScore.textContent = String(score);
  }
}

function startGame() {
  score = 0;
  remaining = 30;
  playing = true;
  gameScore.textContent = "0";
  gameTime.textContent = "30 Sek.";
  gameStart.textContent = "Läuft...";
  gameStart.disabled = true;
  beat.classList.add("active");

  const levels = { easy: 850, medium: 650, hard: 430 };
  moveBeat();
  beatTimer = setInterval(moveBeat, levels[gameLevel.value]);

  timer = setInterval(() => {
    remaining -= 1;
    gameTime.textContent = `${remaining} Sek.`;
    if (remaining <= 0) stopGame();
  }, 1000);
}

beat.addEventListener("click", () => {
  if (!playing) return;
  score += 10;
  gameScore.textContent = String(score);
  moveBeat();
});

gameStart.addEventListener("click", () => {
  clearInterval(timer);
  clearInterval(beatTimer);
  gameStart.disabled = false;
  startGame();
});

const requestForm = document.querySelector("#request-form");
requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(requestForm);
  const name = data.get("name");
  const song = data.get("song");
  const message = data.get("message");
  const subject = encodeURIComponent(`Musikwunsch von ${name}`);
  const body = encodeURIComponent(`Musikwunsch:\n${song}\n\nVon: ${name}\n\nNachricht:\n${message || "-"}`);
  window.location.href = `mailto:partyzuhause67@gmail.com?subject=${subject}&body=${body}`;
});
