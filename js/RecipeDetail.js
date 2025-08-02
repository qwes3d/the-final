export function showRecipeDetail(recipe) {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>
      <h2>${recipe.title}</h2>
      <img src="${recipe.image}" alt="${recipe.title}" />
      <p><strong>Ready in:</strong> ${recipe.readyInMinutes} mins</p>
      <p><strong>Servings:</strong> ${recipe.servings}</p>
      <p><strong>Ingredients:</strong></p>
      <ul>
        ${recipe.extendedIngredients
          .map(ing => `<li>${ing.original}</li>`)
          .join("")}
      </ul>
      <a href="${recipe.sourceUrl}" target="_blank">View Full Recipe</a>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector(".close").onclick = () => modal.remove();
}
