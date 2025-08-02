

export function clearElement(el) {
  el.innerHTML = "";
}

export function switchView(hideEl, showEl) {
  hideEl.style.display = "none";
  showEl.style.display = "block";
}

export function toggleView(...elements) {
  elements.forEach(el => {
    el.style.display = el.style.display === "none" ? "block" : "none";
  });
}


export function renderFavorites(favContainer, favorites) {
  favContainer.innerHTML = favorites.map(recipe => `
    <div class="recipe-card">
      <img src="${recipe.image}" alt="${recipe.label}" />
      <h3>${recipe.label}</h3>
    </div>
  `).join("");
}
