export function createRecipeCard(recipe, showFavorite = true) {
  const card = document.createElement('div');
  card.classList.add('recipe-card');
  card.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.title}" />
    <h3>${recipe.title}</h3>
    <p><strong>Ready in:</strong> ${recipe.readyInMinutes} mins</p>
    <button class="view-detail">View Details</button>
    ${showFavorite ? '<button class="add-favorite">Add to Favorites</button>' : ''}
  `;
  return card;
}

export default class RecipeCard {
  constructor(recipe, showDetail, addToFavorites, showFavorite = true) {
    this.recipe = recipe;
    this.showDetail = showDetail;
    this.addToFavorites = addToFavorites;
    this.showFavorite = showFavorite;
  }

  render() {
    const card = document.createElement('div');
    card.classList.add('recipe-card');
    card.innerHTML = `
      <img src="${this.recipe.image}" alt="${this.recipe.title}" />
      <h3>${this.recipe.title}</h3>
      <p><strong>Ready in:</strong> ${this.recipe.readyInMinutes} mins</p>
      <button class="view-detail">View Details</button>
      ${this.showFavorite ? '<button class="add-favorite">Add to Favorites</button>' : ''}
    `;

    card.querySelector('.view-detail').addEventListener('click', () => {
      this.showDetail(this.recipe);
    });

    if (this.addToFavorites && this.showFavorite) {
      card.querySelector('.add-favorite').addEventListener('click', () => {
        this.addToFavorites(this.recipe);
      });
    }

    return card;
  }
}
