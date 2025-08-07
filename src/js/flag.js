// --- Flag Guessing Game --- //
// File: FlagGuessingGame.js

export function initFlagGuessingGame(containerId) {
  const container = document.getElementById(containerId);
  const title = document.createElement("h3");
  title.textContent = "Flag Guessing Game";

  const flagImg = document.createElement("img");
  const input = document.createElement("input");
  const submitBtn = document.createElement("button");
  const result = document.createElement("p");

  input.placeholder = "Guess the country...";
  submitBtn.textContent = "Submit";

  container.append(title, flagImg, input, submitBtn, result);

  let correctCountry = "";

  async function loadFlag() {
    const res = await fetch("https://restcountries.com/v3.1/all");
    const countries = await res.json();
    const random = countries[Math.floor(Math.random() * countries.length)];
    flagImg.src = random.flags.svg;
    correctCountry = random.name.common;
  }

  submitBtn.addEventListener("click", () => {
    const guess = input.value.trim().toLowerCase();
    if (guess === correctCountry.toLowerCase()) {
      result.textContent = "Correct! 🎉";
    } else {
      result.textContent = `Oops! It was ${correctCountry}`;
    }
    input.value = "";
    setTimeout(() => {
      result.textContent = "";
      loadFlag();
    }, 2000);
  });

  loadFlag();
}
