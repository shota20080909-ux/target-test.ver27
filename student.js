let words = [];
let currentIndex = 0;
let wrongAnswers = [];
let correctCount = 0;

function startTest() {
  const unitName = document.getElementById("unitSelect").value;
  const allUnits = JSON.parse(localStorage.getItem("units") || "{}");
  if (!unitName || !allUnits[unitName]) {
    alert("単元を選択してください。");
    return;
  }
  words = shuffle(Object.entries(allUnits[unitName]));
  currentIndex = 0;
  correctCount = 0;
  wrongAnswers = [];

  document.querySelector(".test-area").classList.add("hidden");
  document.getElementById("quizArea").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= words.length) return endTest();
  const [jp] = words[currentIndex];
  document.getElementById("question").textContent = `「${jp}」の英語は？`;
  document.getElementById("answer").value = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("endBtn").classList.add("hidden");

  document.getElementById("progress").textContent =
    `あと ${words.length - currentIndex} 問`;
}

function submitAnswer() {
  const answer = document.getElementById("answer").value.trim();
  const [jp, en] = words[currentIndex];
  const feedback = document.getElementById("feedback");

  if (answer.toLowerCase() === en.toLowerCase() || answer === "") {
    if (answer.toLowerCase() === en.toLowerCase()) {
      feedback.textContent = "✅ 正解！";
      feedback.style.color = "green";
      correctCount++;
    } else {
      feedback.textContent = `❌ 不正解（正解：${en}）`;
      feedback.style.color = "red";
      wrongAnswers.push([jp, en]);
    }
  } else {
    feedback.textContent = `❌ 不正解（正解：${en}）`;
    feedback.style.color = "red";
    wrongAnswers.push([jp, en]);
  }

  document.getElementById("nextBtn").classList.remove("hidden");
  document.getElementById("endBtn").classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function endTest() {
  document.getElementById("quizArea").classList.add("hidden");
  document.getElementById("resultArea").classList.remove("hidden");
  document.getElementById("score").textContent =
    `正解数：${correctCount} / ${words.length}`;
}

function retryWrong() {
  if (wrongAnswers.length === 0) {
    alert("間違えた問題はありません！");
    return;
  }
  words = shuffle(wrongAnswers);
  currentIndex = 0;
  correctCount = 0;
  wrongAnswers = [];
  document.getElementById("resultArea").classList.add("hidden");
  document.getElementById("quizArea").classList.remove("hidden");
  showQuestion();
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

document.getElementById("answer").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    if (!document.getElementById("nextBtn").classList.contains("hidden")) nextQuestion();
    else submitAnswer();
  }
});

window.addEventListener("load", () => {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  const select = document.getElementById("unitSelect");
  Object.keys(units).forEach(name => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    select.appendChild(opt);
  });
});