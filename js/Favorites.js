
const FAVORITE_KEY = "favorite_recipes";

export function saveToFavorites(recipe) {
  let favs = JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];
  if (!favs.find(r => r.uri === recipe.uri)) {
    favs.push(recipe);
    localStorage.setItem(FAVORITE_KEY, JSON.stringify(favs));
  }
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];
}