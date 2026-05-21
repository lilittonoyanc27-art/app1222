const state = {
  players: [
    { name: "Գոռ", score: 0 },
    { name: "Գայանե", score: 0 }
  ],
  questions: [],
  currentIndex: 0,
  turn: 0,
  answered: false
};

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const nextBtn = document.getElementById("nextBtn");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

const topicLabels = {
  presente: "Presente — ներկա ժամանակ",
  perfecto: "Pretérito Perfecto — արել եմ",
  imperfecto: "Pretérito Imperfecto — անում էի",
  mixed: "Խառը ժամանակներ"
};

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function startGame() {
  const p1 = document.getElementById("playerOneName").value.trim() || "Գոռ";
  const p2 = document.getElementById("playerTwoName").value.trim() || "Գայանե";
  const topic = document.getElementById("topicSelect").value;
  const count = Number(document.getElementById("roundCount").value);

  state.players = [{ name: p1, score: 0 }, { name: p2, score: 0 }];
  state.currentIndex = 0;
  state.turn = 0;
  state.answered = false;

  const pool = topic === "mixed" ? QUESTION_BANK : QUESTION_BANK.filter(q => q.topic === topic);
  state.questions = shuffle(pool).slice(0, count);

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  document.getElementById("playerOneTitle").textContent = p1;
  document.getElementById("playerTwoTitle").textContent = p2;

  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  state.answered = false;
  feedbackEl.className = "feedback hidden";
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");

  document.getElementById("playerOneScore").textContent = state.players[0].score;
  document.getElementById("playerTwoScore").textContent = state.players[1].score;
  document.getElementById("roundLabel").textContent = `Հարց ${state.currentIndex + 1} / ${state.questions.length}`;
  document.getElementById("progressBar").style.width = `${(state.currentIndex / state.questions.length) * 100}%`;
  document.getElementById("turnPill").textContent = `Հերթը՝ ${state.players[state.turn].name}`;
  document.getElementById("topicPill").textContent = topicLabels[q.topic];
  document.getElementById("questionText").textContent = q.question;
  document.getElementById("armenianHint").textContent = q.prompt;

  document.getElementById("playerOneBox").className = `player ${state.turn === 0 ? "active-gor" : ""}`;
  document.getElementById("playerTwoBox").className = `player ${state.turn === 1 ? "active-gayane" : ""}`;

  answersEl.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(btn);
  });
}

function chooseAnswer(index) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.currentIndex];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  const isCorrect = index === q.answer;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === index && !isCorrect) btn.classList.add("wrong");
  });

  if (isCorrect) {
    state.players[state.turn].score += 10;
    feedbackEl.className = "feedback good";
    feedbackEl.innerHTML = `✅ Ճիշտ է։ +10 միավոր<br>${q.explanation}`;
  } else {
    feedbackEl.className = "feedback bad";
    feedbackEl.innerHTML = `❌ Սխալ է։ Ճիշտ պատասխանն է՝ <b>${q.options[q.answer]}</b><br>${q.explanation}`;
  }

  document.getElementById("playerOneScore").textContent = state.players[0].score;
  document.getElementById("playerTwoScore").textContent = state.players[1].score;
  nextBtn.textContent = state.currentIndex === state.questions.length - 1 ? "Ավարտել խաղը" : "Հաջորդ հարցը";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if (state.currentIndex >= state.questions.length - 1) {
    endGame();
    return;
  }
  state.currentIndex += 1;
  state.turn = state.turn === 0 ? 1 : 0;
  renderQuestion();
}

function endGame() {
  document.getElementById("progressBar").style.width = "100%";
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  const [p1, p2] = state.players;
  document.getElementById("finalOneName").textContent = p1.name;
  document.getElementById("finalTwoName").textContent = p2.name;
  document.getElementById("finalOneScore").textContent = p1.score;
  document.getElementById("finalTwoScore").textContent = p2.score;

  if (p1.score > p2.score) {
    document.getElementById("winnerTitle").textContent = `🏆 Հաղթեց ${p1.name}`;
    document.getElementById("winnerText").textContent = `${p1.name}-ը այսօր ավելի արագ ճանաչեց իսպաներենի ժամանակները։`;
  } else if (p2.score > p1.score) {
    document.getElementById("winnerTitle").textContent = `🏆 Հաղթեց ${p2.name}`;
    document.getElementById("winnerText").textContent = `${p2.name}-ը հավաքեց ավելի շատ միավոր։`;
  } else {
    document.getElementById("winnerTitle").textContent = "🤝 Ոչ-ոքի";
    document.getElementById("winnerText").textContent = "Գոռն ու Գայանեն հավասար ուժեղ էին։";
  }
}

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => {
  endScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});
