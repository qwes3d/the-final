//recipeesearch

import {API_KEY, API_BASE_URL } from './apiConfig.js';

export async function fetchRecipes(ingredient, cuisine) {
  const url = API_BASE_URL(ingredient, cuisine);

  const options = {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com',
    }
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Failed to fetch recipes:", error);
    return [];
  }
}
