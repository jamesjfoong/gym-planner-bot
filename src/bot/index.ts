/**
 * Bot initialization and configuration
 */

import { Bot } from "grammy";

// Import middleware
import {
  accessControlMiddleware,
  getAccessControlStatus,
} from "./middleware/access-control.js";

// Import command handlers
import startCommands from "./commands/start.js";
import workoutCommands from "./commands/workout.js";
import mealCommands from "./commands/meal.js";
import settingsCommands from "./commands/settings.js";
import aiCommands from "./commands/ai.js";

/**
 * Create and configure the bot instance
 */
export function createBot(token: string): Bot {
  const bot = new Bot(token);

  // Error handling
  bot.catch((err) => {
    console.error("Bot error:", err);
  });

  // Access control middleware - MUST be first!
  bot.use(accessControlMiddleware);

  // Register command handlers
  bot.use(startCommands);
  bot.use(workoutCommands);
  bot.use(mealCommands);
  bot.use(settingsCommands);
  bot.use(aiCommands);

  // Handle unknown commands
  bot.on("message:text", async (ctx) => {
    // Only respond to messages that look like commands
    if (ctx.message.text.startsWith("/")) {
      await ctx.reply(
        "🤔 I don't recognize that command.\n\n" +
          "Try /help to see all available commands!"
      );
    }
  });

  // Log access control status
  const accessStatus = getAccessControlStatus();
  if (accessStatus.enabled) {
    console.log(
      `🔐 Access control: ENABLED (${accessStatus.allowedCount} users whitelisted)`
    );
  } else {
    console.log("⚠️ Access control: DISABLED (open to all users)");
  }

  return bot;
}

/**
 * Start the bot with long polling (development)
 */
export async function startBotPolling(bot: Bot) {
  console.log("🤖 Starting bot with long polling...");

  // Set bot commands for menu
  await bot.api.setMyCommands([
    { command: "start", description: "Start the bot or show main menu" },
    { command: "today", description: "Show today's workout & meals" },
    { command: "workout", description: "View detailed workout" },
    { command: "meal", description: "View meal plan" },
    { command: "done", description: "Mark workout as complete" },
    { command: "stats", description: "View your progress stats" },
    { command: "ai", description: "🤖 AI-powered features" },
    { command: "settings", description: "Configure preferences" },
    { command: "help", description: "Show help" },
  ]);

  await bot.start({
    onStart: (botInfo) => {
      console.log(`✅ Bot started as @${botInfo.username}`);
      console.log(
        "📱 Open Telegram and search for your bot to start chatting!"
      );
    },
  });
}
