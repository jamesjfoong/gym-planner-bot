/**
 * Settings command handlers
 */

import { Composer, InlineKeyboard } from "grammy";
import type { Context } from "grammy";
import { userDb } from "../../database/index.js";
import { workoutPlans } from "../../data/workouts.js";
import {
  settingsKeyboard,
  getWorkoutPlanKeyboard,
  getTimeSelectionKeyboard,
  mainMenuKeyboard,
} from "../keyboards/index.js";

const composer = new Composer();

// ============ /settings Command ============

composer.command("settings", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  const plan = workoutPlans[user.workoutPlan];
  const notifStatus = user.notificationsEnabled ? "🔔 On" : "🔕 Off";

  const message = `
⚙️ *Settings*

*Current Configuration:*
• 🏋️ Workout Plan: *${plan.name}*
• 🔔 Notifications: *${notifStatus}*
• ⏰ Reminder Time: *${user.morningReminderTime}*
• 🌍 Timezone: *${user.timezone}*

_Tap a button below to change:_
  `;

  await ctx.reply(message, {
    parse_mode: "Markdown",
    reply_markup: settingsKeyboard,
  });
});

// ============ Settings Callback ============

composer.callbackQuery("settings", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const plan = workoutPlans[user.workoutPlan];
  const notifStatus = user.notificationsEnabled ? "🔔 On" : "🔕 Off";

  const message = `
⚙️ *Settings*

*Current Configuration:*
• 🏋️ Workout Plan: *${plan.name}*
• 🔔 Notifications: *${notifStatus}*
• ⏰ Reminder Time: *${user.morningReminderTime}*
• 🌍 Timezone: *${user.timezone}*

_Tap a button below to change:_
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: settingsKeyboard,
  });

  await ctx.answerCallbackQuery();
});

// ============ Change Workout Plan ============

composer.callbackQuery("change_plan", async (ctx) => {
  await ctx.editMessageText(
    "🏋️ *Select Your Workout Plan*\n\n" +
      "_Choose the plan that fits your schedule:_",
    {
      parse_mode: "Markdown",
      reply_markup: getChangePlanKeyboard(),
    }
  );

  await ctx.answerCallbackQuery();
});

function getChangePlanKeyboard(): InlineKeyboard {
  const keyboard = new InlineKeyboard();

  Object.values(workoutPlans).forEach((plan) => {
    keyboard.text(
      `${plan.name} (${plan.daysPerWeek}d/wk)`,
      `change_to_plan:${plan.id}`
    );
    keyboard.row();
  });

  keyboard.text("« Cancel", "settings");
  return keyboard;
}

composer.callbackQuery(/^change_to_plan:(.+)$/, async (ctx) => {
  const planId = ctx.match[1];
  const plan = workoutPlans[planId];

  if (!plan || !ctx.from) {
    await ctx.answerCallbackQuery({ text: "Invalid plan" });
    return;
  }

  userDb.update(ctx.from.id, { workoutPlan: planId });

  await ctx.editMessageText(
    `✅ *Plan Updated!*\n\n` +
      `You're now on: *${plan.name}*\n\n` +
      `${plan.description}`,
    {
      parse_mode: "Markdown",
      reply_markup: settingsKeyboard,
    }
  );

  await ctx.answerCallbackQuery({ text: "✅ Plan changed!" });
});

// ============ Toggle Notifications ============

composer.callbackQuery("toggle_notifications", async (ctx) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.answerCallbackQuery({ text: "Please /start first" });
    return;
  }

  const newValue = !user.notificationsEnabled;
  userDb.update(ctx.from.id, { notificationsEnabled: newValue });

  const status = newValue ? "🔔 Enabled" : "🔕 Disabled";

  await ctx.answerCallbackQuery({ text: `Notifications ${status}` });

  // Refresh settings view
  const updatedUser = userDb.findByTelegramId(ctx.from.id)!;
  const plan = workoutPlans[updatedUser.workoutPlan];
  const notifStatus = updatedUser.notificationsEnabled ? "🔔 On" : "🔕 Off";

  const message = `
⚙️ *Settings*

*Current Configuration:*
• 🏋️ Workout Plan: *${plan.name}*
• 🔔 Notifications: *${notifStatus}*
• ⏰ Reminder Time: *${updatedUser.morningReminderTime}*
• 🌍 Timezone: *${updatedUser.timezone}*

_Tap a button below to change:_
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: settingsKeyboard,
  });
});

// ============ Change Reminder Time ============

composer.callbackQuery("change_reminder_time", async (ctx) => {
  await ctx.editMessageText(
    "⏰ *Select Reminder Time*\n\n" +
      "_When should I remind you about your workout?_",
    {
      parse_mode: "Markdown",
      reply_markup: getTimeSelectionKeyboard(),
    }
  );

  await ctx.answerCallbackQuery();
});

composer.callbackQuery(/^set_time:(.+)$/, async (ctx) => {
  const time = ctx.match[1];

  if (!ctx.from) return;

  userDb.update(ctx.from.id, { morningReminderTime: time });

  await ctx.answerCallbackQuery({ text: `⏰ Reminder set to ${time}` });

  // Return to settings
  const user = userDb.findByTelegramId(ctx.from.id)!;
  const plan = workoutPlans[user.workoutPlan];
  const notifStatus = user.notificationsEnabled ? "🔔 On" : "🔕 Off";

  const message = `
⚙️ *Settings*

*Current Configuration:*
• 🏋️ Workout Plan: *${plan.name}*
• 🔔 Notifications: *${notifStatus}*
• ⏰ Reminder Time: *${user.morningReminderTime}*
• 🌍 Timezone: *${user.timezone}*

✅ _Reminder time updated!_
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: settingsKeyboard,
  });
});

// ============ Change Timezone ============

composer.callbackQuery("change_timezone", async (ctx) => {
  const timezones = [
    "Asia/Bangkok",
    "Asia/Jakarta",
    "Asia/Singapore",
    "Asia/Tokyo",
    "Europe/London",
    "America/New_York",
    "America/Los_Angeles",
    "Australia/Sydney",
  ];

  const keyboard = new InlineKeyboard();

  timezones.forEach((tz, index) => {
    const shortName = tz.split("/")[1].replace("_", " ");
    keyboard.text(shortName, `set_tz:${tz}`);
    if ((index + 1) % 2 === 0) keyboard.row();
  });

  keyboard.row().text("« Cancel", "settings");

  await ctx.editMessageText(
    "🌍 *Select Your Timezone*\n\n" +
      "_This affects when you receive notifications:_",
    {
      parse_mode: "Markdown",
      reply_markup: keyboard,
    }
  );

  await ctx.answerCallbackQuery();
});

composer.callbackQuery(/^set_tz:(.+)$/, async (ctx) => {
  const timezone = ctx.match[1];

  if (!ctx.from) return;

  userDb.update(ctx.from.id, { timezone });

  await ctx.answerCallbackQuery({ text: `🌍 Timezone set to ${timezone}` });

  // Return to settings
  const user = userDb.findByTelegramId(ctx.from.id)!;
  const plan = workoutPlans[user.workoutPlan];
  const notifStatus = user.notificationsEnabled ? "🔔 On" : "🔕 Off";

  const message = `
⚙️ *Settings*

*Current Configuration:*
• 🏋️ Workout Plan: *${plan.name}*
• 🔔 Notifications: *${notifStatus}*
• ⏰ Reminder Time: *${user.morningReminderTime}*
• 🌍 Timezone: *${user.timezone}*

✅ _Timezone updated!_
  `;

  await ctx.editMessageText(message, {
    parse_mode: "Markdown",
    reply_markup: settingsKeyboard,
  });
});

export default composer;
