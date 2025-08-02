
// --- Main Script to Initialize All --- //
// File: gamesInit.js

import { initFlagGuessingGame } from "./flagguesing.js";
import { initGeographyTrivia } from "./geography.js";
import { initTimeTraveler } from "./TimeTraveler.js";

export function initializeHomeGames() {
  initFlagGuessingGame("flag-game");
  initGeographyTrivia("trivia-game");
  initTimeTraveler("time-traveler");
}