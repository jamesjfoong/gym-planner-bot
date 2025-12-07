/**
 * Inline keyboards for Telegram Bot
 */

import { InlineKeyboard } from "grammy";
import type { WorkoutPlan, WorkoutDay } from "../../types/index.js";

// ============ Main Menu Keyboard ============

export const mainMenuKeyboard = new InlineKeyboard()
  .text("💪 Today's Workout", "today_workout")
  .text("🍽 Meal Plan", "today_meals")
  .row()
  .text("🤖 AI Coach", "ai_menu")
  .text("📊 My Stats", "stats")
  .row()
  .text("⚙️ Settings", "settings");

// ============ Workout Plan Selection ============

export function getWorkoutPlanKeyboard(): InlineKeyboard {
  // Import dynamically to avoid circular dependency
  const { workoutPlans } = require("../data/workouts.js") as {
    workoutPlans: Record<string, WorkoutPlan>;
  };
  const keyboard = new InlineKeyboard();

  Object.values(workoutPlans).forEach((plan: WorkoutPlan, index: number) => {
    keyboard.text(`${plan.name}`, `select_plan:${plan.id}`);
    if ((index + 1) % 2 === 0) keyboard.row();
  });

  return keyboard;
}

// ============ Workout View Keyboard ============

export const workoutCompleteKeyboard = new InlineKeyboard()
  .text("✅ Complete", "workout_complete")
  .text("📋 Details", "workout_detailed")
  .row()
  .text("🔄 Swap Exercises", "workout_swap_menu")
  .row()
  .text("⏭ Skip Today", "workout_skip")
  .text("« Menu", "main_menu");

// Detailed view keyboard
export const workoutDetailedKeyboard = new InlineKeyboard()
  .text("✅ Complete", "workout_complete")
  .text("📋 Simple View", "today_workout")
  .row()
  .text("🔄 Swap Exercises", "workout_swap_menu")
  .row()
  .text("⏭ Skip Today", "workout_skip")
  .text("« Menu", "main_menu");

// ============ Exercise Swap Keyboard ============

export function getExerciseSwapKeyboard(workout: WorkoutDay): InlineKeyboard {
  const keyboard = new InlineKeyboard();

  workout.exercises.forEach((exercise, index) => {
    // Only show exercises that have alternatives
    if (exercise.alternatives && exercise.alternatives.length > 0) {
      keyboard.text(`${index + 1}. ${exercise.name}`, `swap_exercise:${index}`);
      if ((index + 1) % 2 === 0) keyboard.row();
    }
  });

  keyboard.row().text("« Back to Workout", "today_workout");
  return keyboard;
}

export function getAlternativesKeyboard(
  exerciseIndex: number,
  alternatives: string[]
): InlineKeyboard {
  const keyboard = new InlineKeyboard();

  alternatives.forEach((alt, index) => {
    keyboard.text(alt, `use_alternative:${exerciseIndex}:${index}`);
    keyboard.row();
  });

  keyboard.text("« Back", "workout_swap_menu");
  return keyboard;
}

// ============ Skip Reason Keyboard ============

export const skipReasonKeyboard = new InlineKeyboard()
  .text("🤒 Not feeling well", "skip_reason:sick")
  .row()
  .text("⏰ No time today", "skip_reason:busy")
  .row()
  .text("😴 Need extra rest", "skip_reason:rest")
  .row()
  .text("🎯 Just skip", "skip_reason:none")
  .row()
  .text("« Cancel", "today_workout");

// ============ Settings Keyboard ============

export const settingsKeyboard = new InlineKeyboard()
  .text("🏋️ Change Workout Plan", "change_plan")
  .row()
  .text("🔔 Toggle Notifications", "toggle_notifications")
  .row()
  .text("⏰ Change Reminder Time", "change_reminder_time")
  .row()
  .text("🌍 Change Timezone", "change_timezone")
  .row()
  .text("« Back to Menu", "main_menu");

// ============ Confirmation Keyboards ============

export const confirmKeyboard = new InlineKeyboard()
  .text("✅ Yes", "confirm_yes")
  .text("❌ No", "confirm_no");

// ============ Back to Menu ============

export const backToMenuKeyboard = new InlineKeyboard().text(
  "« Back to Menu",
  "main_menu"
);

// ============ Time Selection ============

export function getTimeSelectionKeyboard(): InlineKeyboard {
  const times = [
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "18:00",
    "19:00",
    "20:00",
  ];
  const keyboard = new InlineKeyboard();

  times.forEach((time, index) => {
    keyboard.text(time, `set_time:${time}`);
    if ((index + 1) % 4 === 0) keyboard.row();
  });

  keyboard.row().text("« Cancel", "settings");
  return keyboard;
}

// ============ Meal Keyboards ============

export const mealDetailKeyboard = new InlineKeyboard()
  .text("🌅 Breakfast", "meal:breakfast")
  .text("☀️ Lunch", "meal:lunch")
  .row()
  .text("🌙 Dinner", "meal:dinner")
  .text("🍎 Snacks", "meal:snacks")
  .row()
  .text("« Back to Menu", "main_menu");

export function getMealRegenerateKeyboard(mealType: string): InlineKeyboard {
  return new InlineKeyboard()
    .text("🔄 Get Another Suggestion", `regenerate_meal:${mealType}`)
    .row()
    .text("« Back to Meals", "today_meals");
}
