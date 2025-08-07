// DiscoverCountry.mjs
export async function fetchCountries() {
  const res = await fetch("https://restcountries.com/v3.1/all");
  if (!res.ok) throw new Error("Failed to fetch countries.");
  const data = await res.json();
  return data;
}

export function pickRandomCountry(countries) {
  const index = Math.floor(Math.random() * countries.length);
  return countries[index];
}

export function displayCountry(country) {
  const container = document.getElementById("country-info");
  const name = country.name.common;
  const flag = country.flags?.svg || country.flags?.png;
  const region = country.region;
  const capital = country.capital?.[0] || "Unknown";

  container.innerHTML = `
    <img src="${flag}" alt="Flag of ${name}" width="250">
    <h3>${name}</h3>
    <p><strong>Capital:</strong> ${capital}</p>
    <p><strong>Region:</strong> ${region}</p>
    <p><strong>Fun Fact:</strong> Did you know ${name} is located in ${region}?</p>
  `;
}
