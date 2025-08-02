
// --- Time Traveler (Current Time in Random Country) --- //
// File: TimeTraveler.js

export function initTimeTraveler(containerId) {
  const container = document.getElementById(containerId);
  const title = document.createElement("h3");
  title.textContent = "Time Traveler – What Time Is It There?";

  const display = document.createElement("p");
  const refreshBtn = document.createElement("button");
  refreshBtn.textContent = "Show Another Country Time";

  container.append(title, display, refreshBtn);

  async function showTime() {
    const res = await fetch("https://restcountries.com/v3.1/all");
    const countries = await res.json();
    const random = countries[Math.floor(Math.random() * countries.length)];
    const country = random.name.common;
    const timezone = random.timezones ? random.timezones[0] : "UTC";

    const now = new Date().toLocaleString("en-US", { timeZone: timezone });
    display.textContent = `In ${country}, it's currently ${now} (${timezone})`;
  }

  refreshBtn.addEventListener("click", showTime);
  showTime();
}
