/**
 * Notification Scheduler Service
 * Sends daily workout and meal reminders to users
 */

import cron from "node-cron";
import type { Bot } from "grammy";
import { userDb } from "../database/index.js";
import {
  workoutPlans,
  getWorkoutForDay,
  formatWorkoutMessage,
  formatRestDayMessage,
} from "../data/workouts.js";
import { getDailyMeals, formatDailyMealsMessage } from "../data/meals.js";
import {
  workoutCompleteKeyboard,
  mealDetailKeyboard,
} from "../bot/keyboards/index.js";

/**
 * Initialize the scheduler with the bot instance
 */
export function initScheduler(bot: Bot) {
  console.log("📅 Initializing notification scheduler...");

  // Check every minute for users who need notifications
  // In production, you'd want a more sophisticated approach
  cron.schedule("* * * * *", async () => {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    // Get all active users
    const users = userDb.getActiveUsers();

    for (const user of users) {
      // Check if it's time for this user's reminder
      if (user.morningReminderTime === currentTime) {
        try {
          await sendMorningReminder(bot, user);
        } catch (error) {
          console.error(
            `Failed to send reminder to user ${user.telegramId}:`,
            error
          );
        }
      }
    }
  });

  // Weekly summary - Sunday at 20:00
  cron.schedule("0 20 * * 0", async () => {
    console.log("📊 Sending weekly summaries...");
    const users = userDb.getActiveUsers();

    for (const user of users) {
      try {
        await sendWeeklySummary(bot, user);
      } catch (error) {
        console.error(
          `Failed to send weekly summary to user ${user.telegramId}:`,
          error
        );
      }
    }
  });

  console.log("✅ Scheduler initialized");
}

/**
 * Send morning workout reminder
 */
async function sendMorningReminder(
  bot: Bot,
  user: { telegramId: number; firstName: string; workoutPlan: string }
) {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const workout = getWorkoutForDay(user.workoutPlan, dayOfWeek);
  const plan = workoutPlans[user.workoutPlan];

  const greeting = getTimeGreeting();

  if (!workout) {
    // Rest day message
    const message = `
${greeting}, ${user.firstName}! 👋

😴 *Today is your Rest Day!*

${formatRestDayMessage(plan)}

💪 Enjoy your recovery and come back stronger tomorrow!
    `;

    await bot.api.sendMessage(user.telegramId, message, {
      parse_mode: "Markdown",
    });
  } else {
    // Workout day message
    const meals = getDailyMeals();

    const message = `
${greeting}, ${user.firstName}! 👋

💪 *Time to crush your workout!*

${formatWorkoutMessage(workout)}

🍳 *Breakfast suggestion:*
${meals.breakfast.name}
_${meals.breakfast.ingredients.slice(0, 3).join(", ")}_

Let's go! Send /done when you finish 🔥
    `;

    await bot.api.sendMessage(user.telegramId, message, {
      parse_mode: "Markdown",
      reply_markup: workoutCompleteKeyboard,
    });
  }

  console.log(
    `📤 Sent morning reminder to ${user.firstName} (${user.telegramId})`
  );
}

/**
 * Send weekly progress summary
 */
async function sendWeeklySummary(
  bot: Bot,
  user: {
    telegramId: number;
    firstName: string;
    id: number;
    workoutPlan: string;
  }
) {
  const { workoutLogDb } = await import("../database/index.js");
  const stats = workoutLogDb.getWeeklyStats(user.id);
  const plan = workoutPlans[user.workoutPlan];

  const percentage =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const filled = Math.round(percentage / 10);
  const progressBar = "█".repeat(filled) + "░".repeat(10 - filled);

  let celebration = "";
  if (percentage >= 80) {
    celebration = "🏆 *AMAZING WEEK!* You crushed it! Keep this energy going!";
  } else if (percentage >= 50) {
    celebration =
      "💪 *Good effort!* You showed up. Let's aim higher next week!";
  } else if (percentage > 0) {
    celebration = "🌱 *Every workout counts!* Small steps lead to big gains.";
  } else {
    celebration = "🚀 *New week, new opportunities!* Let's make it count!";
  }

  const message = `
📊 *Your Weekly Summary*

*Plan:* ${plan.name}

*Progress:*
${progressBar} ${percentage}%

✅ *Completed:* ${stats.completed}/${stats.total} workouts

${celebration}

_See you tomorrow for another great week!_ 💪
  `;

  await bot.api.sendMessage(user.telegramId, message, {
    parse_mode: "Markdown",
  });
  console.log(
    `📊 Sent weekly summary to ${user.firstName} (${user.telegramId})`
  );
}

/**
 * Get appropriate greeting based on time of day
 */
function getTimeGreeting(): string {
  const hour = new Date().getHours();

  if (hour < 12) return "🌅 Good morning";
  if (hour < 17) return "☀️ Good afternoon";
  return "🌙 Good evening";
}

/**
 * Manual trigger for testing - send reminder to specific user
 */
export async function sendTestReminder(bot: Bot, telegramId: number) {
  const user = userDb.findByTelegramId(telegramId);
  if (!user) {
    throw new Error("User not found");
  }

  await sendMorningReminder(bot, user);
  return { success: true, message: `Reminder sent to ${user.firstName}` };
}
