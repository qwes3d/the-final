// File: GeographyTrivia.js

export async function initGeographyTrivia(containerId) {
  const container = document.getElementById(containerId);
  const title = document.createElement("h3");
  title.textContent = "Geography Trivia";

  const question = document.createElement("p");
  const options = document.createElement("div");
  const result = document.createElement("p");

  container.append(title, question, options, result);

  let triviaQuestions = [];

  try {
    const response = await fetch('/data/trivia.json'); // Adjust path as needed
    if (!response.ok) throw new Error('Trivia data failed to load');
    triviaQuestions = await response.json();
  } catch (err) {
    question.textContent = "⚠️ Failed to load trivia questions.";
    console.error(err);
    return;
  }

  function loadQuestion() {
    const q = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
    question.textContent = q.question;
    options.innerHTML = "";
    result.textContent = "";

    q.answers.forEach((ans) => {
      const btn = document.createElement("button");
      btn.textContent = ans;
      btn.onclick = () => {
        result.textContent = ans === q.correct ? "✅ Correct!" : `❌ Nope. Answer: ${q.correct}`;
        setTimeout(loadQuestion, 2500);
      };
      options.appendChild(btn);
    });
  }

  loadQuestion();
}
