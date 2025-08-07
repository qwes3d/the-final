const questionBox = document.getElementById("question-box");
const optionBox = document.getElementById("option-box");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

let questions = [];
let currentQuestionIndex = 0;

// Load trivia questions from JSON
async function loadQuestions() {
  try {
    const res = await fetch("./data/geography.json");
    if (!res.ok) throw new Error("HTTP error " + res.status);
    questions = await res.json();
    displayQuestion();
  } catch (error) {
    questionBox.textContent = "Error loading trivia questions.";
    console.error(error);
  }
}

// Display a question and its options
function displayQuestion() {
  const current = questions[currentQuestionIndex];
  questionBox.textContent = current.question;
  optionBox.innerHTML = "";

  current.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.classList.add("option");
    li.addEventListener("click", () => checkAnswer(option, current.answer));
    optionBox.appendChild(li);
  });

  feedback.textContent = "";
  nextBtn.style.display = "none";
}

// Check user's answer
function checkAnswer(selected, correct) {
  const options = document.querySelectorAll(".option");

  options.forEach(opt => {
    opt.removeEventListener("click", () => {});
    opt.style.pointerEvents = "none";
    opt.classList.add(opt.textContent === correct ? "correct" : "wrong");
  });

  if (selected === correct) {
    feedback.textContent = "✅ Correct!";
  } else {
    feedback.textContent = `❌ Wrong! The correct answer is ${correct}.`;
  }

  nextBtn.style.display = "inline-block";
}

// Next question logic
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
  } else {
    showEndMessage();
  }
});

// Show end message
function showEndMessage() {
  questionBox.textContent = "🎉 You've completed the trivia!";
  optionBox.innerHTML = "";
  feedback.textContent = "";
  nextBtn.style.display = "none";
}

// Initialize
loadQuestions();
