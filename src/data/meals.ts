/**
 * Pre-defined meal templates
 * These are hardcoded for the MVP - can be AI-generated later
 */

import type { Meal, DailyMeals } from "../types/index.js";

// ============ Breakfast Options ============

const breakfastOptions: Meal[] = [
  {
    name: "🍳 Classic Protein Breakfast",
    description: "High protein start to fuel your day",
    calories: 450,
    protein: 35,
    carbs: 30,
    fats: 20,
    ingredients: [
      "3 whole eggs",
      "2 slices whole grain toast",
      "1 banana",
      "1 cup Greek yogurt",
    ],
  },
  {
    name: "🥣 Oatmeal Power Bowl",
    description: "Complex carbs with protein boost",
    calories: 480,
    protein: 25,
    carbs: 60,
    fats: 15,
    ingredients: [
      "1 cup oats",
      "1 scoop protein powder",
      "1 tbsp peanut butter",
      "Handful berries",
      "1 tbsp honey",
    ],
  },
  {
    name: "🥑 Avocado Toast Deluxe",
    description: "Healthy fats to start your day",
    calories: 420,
    protein: 20,
    carbs: 35,
    fats: 25,
    ingredients: [
      "2 slices sourdough",
      "1 avocado",
      "2 poached eggs",
      "Cherry tomatoes",
      "Everything seasoning",
    ],
  },
  {
    name: "🥤 Protein Smoothie",
    description: "Quick and easy liquid breakfast",
    calories: 400,
    protein: 40,
    carbs: 45,
    fats: 10,
    ingredients: [
      "1 banana",
      "1 cup milk",
      "2 scoops protein powder",
      "1 tbsp peanut butter",
      "Ice",
    ],
  },
];

// ============ Lunch Options ============

const lunchOptions: Meal[] = [
  {
    name: "🥗 Grilled Chicken Salad",
    description: "Lean protein with fresh veggies",
    calories: 520,
    protein: 45,
    carbs: 25,
    fats: 28,
    ingredients: [
      "200g grilled chicken",
      "Mixed greens",
      "Cherry tomatoes",
      "Cucumber",
      "Olive oil dressing",
      "Feta cheese",
    ],
  },
  {
    name: "🍚 Chicken Rice Bowl",
    description: "Classic muscle-building meal",
    calories: 600,
    protein: 45,
    carbs: 65,
    fats: 15,
    ingredients: [
      "200g grilled chicken",
      "1 cup brown rice",
      "Steamed broccoli",
      "Soy sauce",
      "Sesame seeds",
    ],
  },
  {
    name: "🌯 Turkey Wrap",
    description: "Convenient and balanced",
    calories: 480,
    protein: 38,
    carbs: 40,
    fats: 18,
    ingredients: [
      "Whole wheat wrap",
      "150g turkey breast",
      "Lettuce",
      "Tomato",
      "Hummus",
      "Cheese",
    ],
  },
  {
    name: "🍜 Salmon Noodle Bowl",
    description: "Omega-3 rich power meal",
    calories: 580,
    protein: 40,
    carbs: 55,
    fats: 22,
    ingredients: [
      "150g grilled salmon",
      "Soba noodles",
      "Edamame",
      "Seaweed",
      "Ginger soy dressing",
    ],
  },
];

// ============ Dinner Options ============

const dinnerOptions: Meal[] = [
  {
    name: "🥩 Steak & Veggies",
    description: "Classic post-workout dinner",
    calories: 650,
    protein: 50,
    carbs: 30,
    fats: 35,
    ingredients: [
      "200g sirloin steak",
      "Roasted sweet potato",
      "Steamed asparagus",
      "Butter",
      "Garlic",
    ],
  },
  {
    name: "🍗 Baked Chicken Thighs",
    description: "Flavorful and protein-packed",
    calories: 580,
    protein: 48,
    carbs: 35,
    fats: 28,
    ingredients: [
      "2 chicken thighs",
      "Roasted vegetables",
      "Quinoa",
      "Lemon herb marinade",
    ],
  },
  {
    name: "🐟 Grilled Fish",
    description: "Light but satisfying",
    calories: 450,
    protein: 42,
    carbs: 30,
    fats: 18,
    ingredients: [
      "200g white fish",
      "Mixed vegetables",
      "Brown rice",
      "Lemon butter sauce",
    ],
  },
  {
    name: "🍝 Lean Beef Pasta",
    description: "Carb refuel for next workout",
    calories: 680,
    protein: 45,
    carbs: 70,
    fats: 22,
    ingredients: [
      "150g lean ground beef",
      "Whole wheat pasta",
      "Marinara sauce",
      "Parmesan cheese",
      "Side salad",
    ],
  },
];

// ============ Snack Options ============

const snackOptions: Meal[] = [
  {
    name: "🍌 Banana & Peanut Butter",
    description: "Quick energy boost",
    calories: 250,
    protein: 8,
    carbs: 30,
    fats: 14,
    ingredients: ["1 banana", "2 tbsp peanut butter"],
  },
  {
    name: "🥜 Mixed Nuts",
    description: "Healthy fats on the go",
    calories: 200,
    protein: 6,
    carbs: 8,
    fats: 18,
    ingredients: ["Handful of almonds, walnuts, cashews"],
  },
  {
    name: "🧀 Cottage Cheese & Fruit",
    description: "Casein protein for muscle recovery",
    calories: 180,
    protein: 20,
    carbs: 15,
    fats: 5,
    ingredients: ["1 cup cottage cheese", "Mixed berries", "Drizzle of honey"],
  },
  {
    name: "🥤 Protein Shake",
    description: "Post-workout recovery",
    calories: 150,
    protein: 25,
    carbs: 5,
    fats: 2,
    ingredients: ["1 scoop whey protein", "Water or milk"],
  },
];

// ============ Helper Functions ============

/**
 * Get random meal for a meal type
 */
function getRandomMeal(options: Meal[]): Meal {
  return options[Math.floor(Math.random() * options.length)];
}

/**
 * Get daily meal plan
 * Uses the day of year as seed for consistency within a day
 */
export function getDailyMeals(date: Date = new Date()): DailyMeals {
  // Use date as seed for pseudo-random but consistent selection
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );

  return {
    breakfast: breakfastOptions[dayOfYear % breakfastOptions.length],
    lunch: lunchOptions[(dayOfYear + 1) % lunchOptions.length],
    dinner: dinnerOptions[(dayOfYear + 2) % dinnerOptions.length],
    snacks: [
      snackOptions[(dayOfYear + 3) % snackOptions.length],
      snackOptions[(dayOfYear + 4) % snackOptions.length],
    ],
  };
}

/**
 * Format a meal for display in Telegram
 */
export function formatMealMessage(meal: Meal): string {
  let message = `*${meal.name}*\n`;
  message += `_${meal.description}_\n\n`;

  if (meal.calories) {
    message += `📊 *Macros:* ${meal.calories} cal | `;
    message += `P: ${meal.protein}g | C: ${meal.carbs}g | F: ${meal.fats}g\n\n`;
  }

  message += `*Ingredients:*\n`;
  meal.ingredients.forEach((ingredient) => {
    message += `• ${ingredient}\n`;
  });

  return message;
}

/**
 * Format full daily meal plan
 */
export function formatDailyMealsMessage(meals: DailyMeals): string {
  let message = `🍽 *Today's Meal Plan*\n\n`;

  message += `*🌅 Breakfast*\n`;
  message += `${meals.breakfast.name}\n`;
  message += `_${meals.breakfast.ingredients.slice(0, 3).join(", ")}..._\n\n`;

  message += `*☀️ Lunch*\n`;
  message += `${meals.lunch.name}\n`;
  message += `_${meals.lunch.ingredients.slice(0, 3).join(", ")}..._\n\n`;

  message += `*🌙 Dinner*\n`;
  message += `${meals.dinner.name}\n`;
  message += `_${meals.dinner.ingredients.slice(0, 3).join(", ")}..._\n\n`;

  message += `*🍎 Snacks*\n`;
  meals.snacks.forEach((snack) => {
    message += `• ${snack.name}\n`;
  });

  // Calculate total macros
  const totalCalories =
    meals.breakfast.calories! +
    meals.lunch.calories! +
    meals.dinner.calories! +
    meals.snacks.reduce((sum, s) => sum + (s.calories || 0), 0);
  const totalProtein =
    meals.breakfast.protein! +
    meals.lunch.protein! +
    meals.dinner.protein! +
    meals.snacks.reduce((sum, s) => sum + (s.protein || 0), 0);

  message += `\n📊 *Daily Total:* ~${totalCalories} cal | ~${totalProtein}g protein`;

  return message;
}

export { breakfastOptions, lunchOptions, dinnerOptions, snackOptions };
