
// Questions Data
const questions = [
  {
    id: 1,
    question: "1. What is the main difference between == and === in JavaScript?",
    answer: [
      { text: "== compares types only, === compares values only", correct: false },
      { text: "== compares values only, === compares values and types", correct: true },
      { text: "Both work exactly the same", correct: false },
      { text: "=== converts data types automatically", correct: false }
    ]
  },
  {
    id: 2,
    question: "2. Which method is used to transform an array into a single value in JavaScript?",
    answer: [
      { text: "map()", correct: false },
      { text: "filter()", correct: false },
      { text: "reduce()", correct: true },
      { text: "forEach()", correct: false }
    ]
  },
  {
    id: 3,
    question: "3. What does event.preventDefault() do?",
    answer: [
      { text: "Stops the event from bubbling", correct: false },
      { text: "Prevents the default browser behavior", correct: true },
      { text: "Removes the event listener", correct: false },
      { text: "Reloads the page", correct: false }
    ]
  },
  {
    id: 4,
    question: "4. Which CSS property controls stacking order?",
    answer: [
      { text: "position", correct: false },
      { text: "display", correct: false },
      { text: "z-index", correct: true },
      { text: "overflow", correct: false }
    ]
  },
  {
    id: 5,
    question: "5. In Flexbox, which property aligns items horizontally by default?",
    answer: [
      { text: "align-items", correct: false },
      { text: "justify-content", correct: true },
      { text: "flex-direction", correct: false },
      { text: "flex-wrap", correct: false }
    ]
  }
];
// State

let currentQuestionIndex = 0;
let score = 0;

const questionBox = document.querySelector(".question");
// Local Storage

function saveProgress() {
  localStorage.setItem(
    "quizProgress",
    JSON.stringify({
      currentQuestionIndex,
      score
    })
  );
}

function loadProgress() {
  const saved = localStorage.getItem("quizProgress");
  if (saved) {
    const data = JSON.parse(saved);
    currentQuestionIndex = data.currentQuestionIndex;
    score = data.score;
  }
}

function clearProgress() {
  localStorage.removeItem("quizProgress");
}
// Start Quiz

function startQuiz() {
  loadProgress();
  showQuestion();
}
// Show Question

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionBox.innerHTML = `
      <h3>${currentQuestion.question}</h3>
      <div class="answers">
        ${currentQuestion.answer
          .map(
            (ans) =>
              `<button class="btn" data-correct="${ans.correct}">
                ${ans.text}
              </button>`
          )
          .join("")}
      </div>
      <button class="next hide">Next</button>
  `;

  const answerButtons = document.querySelectorAll(".btn");
  const nextBtn = document.querySelector(".next");

  answerButtons.forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(btn, nextBtn));
  });

  nextBtn.addEventListener("click", handleNext);
}
// Handle Answer

function handleAnswer(clickedBtn, nextBtn) {
  const isCorrect = clickedBtn.dataset.correct === "true";

  if (isCorrect) {
    score++;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("error");
  }

  document.querySelectorAll(".btn").forEach((btn) => {
    btn.disabled = true;
  });

  nextBtn.classList.remove("hide");

  saveProgress();
}
// Handle Next

function handleNext() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    saveProgress();
    showQuestion();
  } else {
    showResult();
  }
}
// Show Result

function showResult() {
  questionBox.innerHTML = `
    <h3>You scored ${score} out of ${questions.length}</h3>
    <button class="next">Restart</button>
  `;

  if (score === questions.length) {
    const jsConfetti = new JSConfetti();
    jsConfetti.addConfetti();
  }

  clearProgress();

  document.querySelector(".next").addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
  });
}
// Init

window.addEventListener("DOMContentLoaded", startQuiz);

