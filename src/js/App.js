
import { fetchRecipes } from "./RecipeSearch.js";

// Utility: Clear all children from an element
function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

// Utility: Show loading indicator
function showLoading(container) {
  container.innerHTML = "<p>Loading recipes...</p>";
}

// Main event listener for the search form
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const query = form.query.value.trim();
  const cuisine = form.cuisine.value;

  if (!query) {
    results.innerHTML = "<p>Please enter a search term.</p>";
    return;
  }

  showLoading(results);

  try {
    const data = await fetchRecipes(query, cuisine);
    clearElement(results);

    if (!data || data.length === 0) {
      results.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    data.forEach(recipe => {
      const card = createRecipeCard(recipe);

      // Attach detail view handler
      const detailBtn = card.querySelector(".view-detail");
      if (detailBtn) {
        detailBtn.onclick = () => showRecipeDetail(recipe);
      }

      // Attach favorite handler
      const favoriteBtn = card.querySelector(".add-favorite");
      if (favoriteBtn) {
        favoriteBtn.onclick = () => saveToFavorites(recipe);
      }

      results.appendChild(card);
    });

  } catch (error) {
    clearElement(results);
    results.innerHTML = "<p>Error fetching recipes. Please try again later.</p>";
    console.error("Error fetching recipes:", error);
  }
});
