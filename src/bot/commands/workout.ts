/**
 * Workout command handlers
 * Enhanced with detailed view, exercise swaps, and skip reasons
 */

import { Composer } from "grammy";
import type { Context } from "grammy";
import { userDb, workoutLogDb } from "../../database/index.js";
import {
  workoutPlans,
  getWorkoutForDay,
  formatWorkoutMessage,
  formatRestDayMessage,
} from "../../data/workouts.js";
import {
  workoutCompleteKeyboard,
  workoutDetailedKeyboard,
  backToMenuKeyboard,
  mainMenuKeyboard,
  getExerciseSwapKeyboard,
  getAlternativesKeyboard,
  skipReasonKeyboard,
} from "../keyboards/index.js";

const composer = new Composer();

/**
 * Get today's workout for a user
 */
function getTodayWorkout(user: { workoutPlan: string }) {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday
  return getWorkoutForDay(user.workoutPlan, dayOfWeek);
}

// ============ /workout and /today Commands ============

composer.command(["workout", "today"], async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const workout = getTodayWorkout(user);
  const plan = workoutPlans[user.workoutPlan];

  if (!workout) {
    // Rest day
    const message = formatRestDayMessage(plan);
    await ctx.reply(message, {
      parse_mode: "Markdown",
      reply_markup: backToMenuKeyboard,
    });
    return;
  }

  // Get today's date for logging
  const today = new Date().toISOString().split("T")[0];

  // Log that user viewed the workout
  workoutLogDb.logWorkout(user.id, today, workout.id, false);

  const message = `🌅 *Today's Workout*\n\n${formatWorkoutMessage(
    workout,
    false
  )}`;

  await ctx.reply(message, {
    parse_mode: "Markdown",
    reply_markup: workoutCompleteKeyboard,
  });
});

// ============ Callback: Show today's workout ============

composer.callbackQuery("today_workout", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const workout = getTodayWorkout(user);
  const plan = workoutPlans[user.workoutPlan];

  if (!workout) {
    const message = formatRestDayMessage(plan);
    await ctx.editMessageText(message, {
      parse_mode: "Markdown",
      reply_markup: backToMenuKeyboard,
    });
    await ctx.answerCallbackQuery();
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  workoutLogDb.logWorkout(user.id, today, workout.id, false);

  const message = `🌅 *Today's Workout*\n\n${formatWorkoutMessage(
    workout,
    false
  )}`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: workoutCompleteKeyboard,
  });

  await ctx.answerCallbackQuery();
});

// ============ Detailed Workout View ============

composer.callbackQuery("workout_detailed", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const workout = getTodayWorkout(user);

  if (!workout) {
    await ctx.answerCallbackQuery({ text: "Rest day!" });
    return;
  }

  // Show detailed view with rest times, tempo, form tips
  const message =
    `📋 *Detailed Workout View*\n\n${formatWorkoutMessage(workout, true)}\n\n` +
    `💡 *Tempo Guide:* X-Y-Z = seconds for lowering-pause-lifting`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: workoutDetailedKeyboard,
  });

  await ctx.answerCallbackQuery({ text: "📋 Showing details" });
});

// ============ Exercise Swap Menu ============

composer.callbackQuery("workout_swap_menu", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const workout = getTodayWorkout(user);

  if (!workout) {
    await ctx.answerCallbackQuery({ text: "Rest day!" });
    return;
  }

  const message =
    `🔄 *Swap Exercise*\n\n` +
    `Select an exercise to see alternatives:\n\n` +
    `_Choose exercises that work better with your available equipment._`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: getExerciseSwapKeyboard(workout),
  });

  await ctx.answerCallbackQuery();
});

// Handle exercise selection for swap
composer.callbackQuery(/^swap_exercise:(\d+)$/, async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const workout = getTodayWorkout(user);
  if (!workout) return;

  const exerciseIndex = parseInt(ctx.match[1], 10);
  const exercise = workout.exercises[exerciseIndex];

  if (
    !exercise ||
    !exercise.alternatives ||
    exercise.alternatives.length === 0
  ) {
    await ctx.answerCallbackQuery({ text: "No alternatives available" });
    return;
  }

  const message =
    `🔄 *Alternatives for ${exercise.name}*\n\n` +
    `Current: *${exercise.sets}×${exercise.reps}*\n\n` +
    `Select an alternative:`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: getAlternativesKeyboard(exerciseIndex, exercise.alternatives),
  });

  await ctx.answerCallbackQuery();
});

// Handle alternative selection
composer.callbackQuery(/^use_alternative:(\d+):(\d+)$/, async (ctx) => {
  const exerciseIndex = parseInt(ctx.match[1], 10);
  const altIndex = parseInt(ctx.match[2], 10);

  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) return;

  const workout = getTodayWorkout(user);
  if (!workout) return;

  const exercise = workout.exercises[exerciseIndex];
  const alternative = exercise?.alternatives?.[altIndex];

  if (!alternative) {
    await ctx.answerCallbackQuery({ text: "Alternative not found" });
    return;
  }

  // Note: In a full implementation, we'd store this substitution in the database
  // For now, just show confirmation and return to workout
  await ctx.answerCallbackQuery({
    text: `✅ Use ${alternative} instead of ${exercise.name}`,
    show_alert: true,
  });

  // Return to workout view
  const message =
    `🌅 *Today's Workout*\n\n${formatWorkoutMessage(workout, false)}\n\n` +
    `_💡 Tip: You can substitute *${exercise.name}* with *${alternative}*_`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: workoutCompleteKeyboard,
  });
});

// ============ /done Command & Callback ============

composer.command("done", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const workout = getTodayWorkout(user);

  if (!workout) {
    await ctx.reply("😴 Today is a rest day! No workout to mark complete.");
    return;
  }

  // Mark as complete
  workoutLogDb.logWorkout(user.id, today, workout.id, true);

  // Get weekly stats
  const stats = workoutLogDb.getWeeklyStats(user.id);

  const celebrations = ["🔥", "💪", "🎯", "⚡", "🏆", "✨"];
  const randomCelebration =
    celebrations[Math.floor(Math.random() * celebrations.length)];

  const message = `
${randomCelebration} *Workout Complete!*

Great job finishing your *${workout.name}* today!

📊 *This week:* ${stats.completed}/${stats.total} workouts done

${
  stats.completed >= 3
    ? "🏆 You're on fire! Keep it up!"
    : "💪 Every workout counts. Keep pushing!"
}

See you tomorrow! 🙌
  `;

  await ctx.reply(message, {
    parse_mode: "Markdown",
    reply_markup: mainMenuKeyboard,
  });
});

composer.callbackQuery("workout_complete", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const workout = getTodayWorkout(user);

  if (!workout) {
    await ctx.answerCallbackQuery({ text: "Rest day - no workout!" });
    return;
  }

  workoutLogDb.logWorkout(user.id, today, workout.id, true);
  const stats = workoutLogDb.getWeeklyStats(user.id);

  const celebrations = ["🔥", "💪", "🎯", "⚡", "🏆", "✨"];
  const randomCelebration =
    celebrations[Math.floor(Math.random() * celebrations.length)];

  const message = `
${randomCelebration} *Workout Complete!*

Great job finishing your *${workout.name}* today!

📊 *This week:* ${stats.completed}/${stats.total} workouts done

${
  stats.completed >= 3
    ? "🏆 You're on fire! Keep it up!"
    : "💪 Every workout counts. Keep pushing!"
}
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: mainMenuKeyboard,
  });

  await ctx.answerCallbackQuery({ text: "✅ Nice work!" });
});

// ============ Skip Workout with Reasons ============

composer.command("skip", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const workout = getTodayWorkout(user);

  if (!workout) {
    await ctx.reply("😴 Today is already a rest day!");
    return;
  }

  await ctx.reply(
    "⏭ *Skip Today's Workout*\n\n" +
      "Why are you skipping? (This helps track your patterns)",
    {
      parse_mode: "Markdown",
      reply_markup: skipReasonKeyboard,
    }
  );
});

composer.callbackQuery("workout_skip", async (ctx) => {
  if (!ctx.from) return;

  await ctx.editMessageText(
    "⏭ *Skip Today's Workout*\n\n" +
      "Why are you skipping? (This helps track your patterns)",
    {
      parse_mode: "Markdown",
      reply_markup: skipReasonKeyboard,
    }
  );

  await ctx.answerCallbackQuery();
});

composer.callbackQuery(/^skip_reason:(.+)$/, async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const reason = ctx.match[1];
  const today = new Date().toISOString().split("T")[0];
  const workout = getTodayWorkout(user);

  const reasonText: Record<string, string> = {
    sick: "Not feeling well",
    busy: "No time today",
    rest: "Need extra rest",
    none: "Skipped",
  };

  workoutLogDb.logWorkout(
    user.id,
    today,
    workout?.id ?? null,
    false,
    reasonText[reason] || "Skipped"
  );

  let message = "⏭ *Workout Skipped*\n\n";

  if (reason === "sick") {
    message +=
      "🙏 Feel better! Rest up and recover.\n\n_Health first, always._";
  } else if (reason === "busy") {
    message +=
      "⏰ Life happens! Even 10 mins counts.\n\n_Tomorrow is a fresh start!_";
  } else if (reason === "rest") {
    message += "😴 Smart choice! Recovery is growth.\n\n_Listen to your body._";
  } else {
    message +=
      "No worries! Rest when you need to. 🙏\n\n_Tomorrow is a new day!_";
  }

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: mainMenuKeyboard,
  });

  await ctx.answerCallbackQuery();
});

// ============ /stats Command ============

composer.command("stats", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const stats = workoutLogDb.getWeeklyStats(user.id);
  const plan = workoutPlans[user.workoutPlan];

  // Calculate completion percentage
  const percentage =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  // Create progress bar
  const filled = Math.round(percentage / 10);
  const progressBar = "█".repeat(filled) + "░".repeat(10 - filled);

  const message = `
📊 *Your Stats*

*Current Plan:* ${plan.name}
*Schedule:* ${plan.daysPerWeek} days/week

*This Week:*
${progressBar} ${percentage}%
✅ Completed: ${stats.completed}/${stats.total} workouts

${
  percentage >= 80
    ? "🏆 Outstanding! You're crushing it!"
    : percentage >= 50
    ? "💪 Good progress! Keep going!"
    : "🚀 Let's pick up the pace!"
}

_Keep track of your workouts to see your progress!_
  `;

  await ctx.reply(message, {
    parse_mode: "Markdown",
    reply_markup: backToMenuKeyboard,
  });
});

composer.callbackQuery("stats", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const stats = workoutLogDb.getWeeklyStats(user.id);
  const plan = workoutPlans[user.workoutPlan];

  const percentage =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const filled = Math.round(percentage / 10);
  const progressBar = "█".repeat(filled) + "░".repeat(10 - filled);

  const message = `
📊 *Your Stats*

*Current Plan:* ${plan.name}
*Schedule:* ${plan.daysPerWeek} days/week

*This Week:*
${progressBar} ${percentage}%
✅ Completed: ${stats.completed}/${stats.total} workouts

${
  percentage >= 80
    ? "🏆 Outstanding! You're crushing it!"
    : percentage >= 50
    ? "💪 Good progress! Keep going!"
    : "🚀 Let's pick up the pace!"
}
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: backToMenuKeyboard,
  });

  await ctx.answerCallbackQuery();
});

export default composer;
