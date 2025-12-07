/**
 * Meal command handlers
 */

import { Composer } from "grammy";
import type { Context } from "grammy";
import { userDb } from "../../database/index.js";
import {
  getDailyMeals,
  formatDailyMealsMessage,
  formatMealMessage,
} from "../../data/meals.js";
import { mealDetailKeyboard, backToMenuKeyboard } from "../keyboards/index.js";

const composer = new Composer();

// ============ /meal Command ============

composer.command("meal", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const meals = getDailyMeals();
  const message = formatDailyMealsMessage(meals);

  await ctx.reply(message, {
    parse_mode: "Markdown",
    reply_markup: mealDetailKeyboard,
  });
});

// ============ Callback: Show meals from main menu ============

composer.callbackQuery("today_meals", async (ctx) => {
  if (!ctx.from) return;

  const meals = getDailyMeals();
  const message = formatDailyMealsMessage(meals);

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: mealDetailKeyboard,
  });

  await ctx.answerCallbackQuery();
});

// ============ Meal Detail Callbacks ============

composer.callbackQuery("meal:breakfast", async (ctx) => {
  const meals = getDailyMeals();
  const message = `🌅 *Breakfast*\n\n${formatMealMessage(meals.breakfast)}`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: backToMealsKeyboard(),
  });

  await ctx.answerCallbackQuery();
});

composer.callbackQuery("meal:lunch", async (ctx) => {
  const meals = getDailyMeals();
  const message = `☀️ *Lunch*\n\n${formatMealMessage(meals.lunch)}`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: backToMealsKeyboard(),
  });

  await ctx.answerCallbackQuery();
});

composer.callbackQuery("meal:dinner", async (ctx) => {
  const meals = getDailyMeals();
  const message = `🌙 *Dinner*\n\n${formatMealMessage(meals.dinner)}`;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: backToMealsKeyboard(),
  });

  await ctx.answerCallbackQuery();
});

composer.callbackQuery("meal:snacks", async (ctx) => {
  const meals = getDailyMeals();

  let message = `🍎 *Today's Snacks*\n\n`;
  meals.snacks.forEach((snack, index) => {
    message += `*${index + 1}. ${snack.name}*\n`;
    message += `_${snack.description}_\n`;
    message += `📊 ${snack.calories} cal | P: ${snack.protein}g\n`;
    message += `• ${snack.ingredients.join(", ")}\n\n`;
  });

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: backToMealsKeyboard(),
  });

  await ctx.answerCallbackQuery();
});

// ============ Helper Keyboard ============

import { InlineKeyboard } from "grammy";

function backToMealsKeyboard() {
  return new InlineKeyboard()
    .text("« Back to Meal Plan", "today_meals")
    .row()
    .text("« Main Menu", "main_menu");
}

export default composer;
