
//export const API_KEY = import.meta.env.VITE_API_KEY;
export const API_KEY = '3e90eb7a08a04594a460ff4464e3cf06';

export function API_BASE_URL(ingredient, cuisine) {
  const base = "https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch";
  const params = new URLSearchParams({
    query: ingredient,
    number: 10,
    addRecipeInformation: "true",
  });
  if (cuisine) params.append("cuisine", cuisine);
  return `${base}?${params.toString()}`;
}
