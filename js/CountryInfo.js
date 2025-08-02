// main.js
import { fetchCountries, pickRandomCountry, displayCountry } from "./discovercountry.js";

document.getElementById("discover-country").addEventListener("click", async () => {
  try {
    const countries = await fetchCountries();
    const random = pickRandomCountry(countries);
    displayCountry(random);
  } catch (error) {
    console.error(error);
    document.getElementById("country-info").innerHTML = `<p>Failed to load country data.</p>`;
  }
});
