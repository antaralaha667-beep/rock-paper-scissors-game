const emojis = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️"
};

let scores = { user: 0, computer: 0, draw: 0 };

const userEmoji = document.getElementById("userEmoji");
const computerEmoji = document.getElementById("computerEmoji");
const resultText = document.getElementById("resultText");
const userScoreEl = document.getElementById("userScore");
const computerScoreEl = document.getElementById("computerScore");
const drawScoreEl = document.getElementById("drawScore");
const resetBtn = document.getElementById("resetBtn");

document.querySelectorAll(".choice-btn").forEach(btn => {
  btn.addEventListener("click", () => play(btn.dataset.choice));
});

resetBtn.addEventListener("click", () => {
  scores = { user: 0, computer: 0, draw: 0 };
  updateScoreboard();
  resultText.textContent = "Make your move!";
  resultText.className = "result-text";
  userEmoji.textContent = "❓";
  computerEmoji.textContent = "❓";
});

async function play(choice) {
  try {
    const response = await fetch("/play", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice })
    });

    if (!response.ok) throw new Error("Server error");

    const data = await response.json();
    showResult(data);
  } catch (err) {
    resultText.textContent = "Something went wrong. Try again.";
  }
}

function showResult(data) {
  userEmoji.textContent = emojis[data.user];
  computerEmoji.textContent = emojis[data.computer];

  userEmoji.classList.remove("pop");
  computerEmoji.classList.remove("pop");
  void userEmoji.offsetWidth;
  userEmoji.classList.add("pop");
  computerEmoji.classList.add("pop");

  if (data.result === "win") {
    scores.user++;
    resultText.textContent = "You Win! 🎉";
    resultText.className = "result-text win";
  } else if (data.result === "lose") {
    scores.computer++;
    resultText.textContent = "You Lose! 😢";
    resultText.className = "result-text lose";
  } else {
    scores.draw++;
    resultText.textContent = "It's a Draw! 🤝";
    resultText.className = "result-text draw";
  }

  updateScoreboard();
}

function updateScoreboard() {
  userScoreEl.textContent = scores.user;
  computerScoreEl.textContent = scores.computer;
  drawScoreEl.textContent = scores.draw;
}
