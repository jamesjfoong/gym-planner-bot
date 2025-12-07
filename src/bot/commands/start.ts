/**
 * /start command handler
 */

import { Composer } from "grammy";
import type { Context } from "grammy";
import { userDb } from "../../database/index.js";
import {
  mainMenuKeyboard,
  getWorkoutPlanKeyboard,
} from "../keyboards/index.js";
import { workoutPlans } from "../../data/workouts.js";

const composer = new Composer();

// ============ /start Command ============

composer.command("start", async (ctx: Context) => {
  const from = ctx.from;
  if (!from) return;

  // Check if user exists
  let user = userDb.findByTelegramId(from.id);
  const isNewUser = !user;

  if (isNewUser) {
    // Create new user
    user = userDb.create({
      telegramId: from.id,
      username: from.username ?? null,
      firstName: from.first_name,
    });
  }

  // At this point user is guaranteed to exist (either found or created)
  const currentUser = user!;

  const welcomeMessage = isNewUser
    ? `🎉 *Welcome to Gym Planner Bot, ${currentUser.firstName}!*\n\n` +
      `I'm here to help you stay on track with your fitness goals! 💪\n\n` +
      `Let's get you set up. First, choose your workout plan:`
    : `👋 *Welcome back, ${currentUser.firstName}!*\n\n` +
      `Ready to crush another workout? 💪\n\n` +
      `What would you like to do?`;

  if (isNewUser) {
    await ctx.reply(welcomeMessage, {
      parse_mode: "Markdown",
      reply_markup: getWorkoutPlanKeyboard(),
    });
  } else {
    await ctx.reply(welcomeMessage, {
      parse_mode: "Markdown",
      reply_markup: mainMenuKeyboard,
    });
  }
});

// ============ /help Command ============

composer.command("help", async (ctx: Context) => {
  const helpMessage = `
🏋️ *Gym Planner Bot - Help*

*Available Commands:*

/start - Start the bot or show main menu
/today - Show today's workout & meal plan
/workout - View detailed workout for today
/meal - View today's meal plan
/done - Mark today's workout as complete
/stats - View your progress stats
/settings - Configure your preferences
/help - Show this help message

*Quick Tips:*
• Use the inline buttons for easy navigation
• Mark your workouts as complete to track progress
• Check your meal plan daily for nutrition guidance

💡 _Need more help? Just ask!_
  `;

  await ctx.reply(helpMessage, { parse_mode: "Markdown" });
});

// ============ Workout Plan Selection Callback ============

composer.callbackQuery(/^select_plan:(.+)$/, async (ctx) => {
  const planId = ctx.match[1];
  const plan = workoutPlans[planId];

  if (!plan || !ctx.from) {
    await ctx.answerCallbackQuery({ text: "Invalid plan selected" });
    return;
  }

  // Update user's workout plan
  userDb.update(ctx.from.id, { workoutPlan: planId });

  const message = `
✅ *Workout Plan Selected!*

You've selected: *${plan.name}*
${plan.description}

📅 *Schedule:* ${plan.daysPerWeek} days/week

*Your weekly workout days:*
${plan.schedule
  .map((day, i) => `${i + 1}. ${day.emoji} ${day.name}`)
  .join("\n")}

I'll send you daily reminders at *08:00* by default. You can change this in settings.

Let's get started! 💪
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: mainMenuKeyboard,
  });

  await ctx.answerCallbackQuery({ text: "✅ Plan saved!" });
});

// ============ Main Menu Callback ============

composer.callbackQuery("main_menu", async (ctx) => {
  const user = ctx.from ? userDb.findByTelegramId(ctx.from.id) : null;
  const name = user?.firstName || "there";

  await ctx.editMessageText(`👋 *Hey ${name}!*\n\nWhat would you like to do?`, {
    parse_mode: "Markdown",
    reply_markup: mainMenuKeyboard,
  });

  await ctx.answerCallbackQuery();
});

export default composer;
