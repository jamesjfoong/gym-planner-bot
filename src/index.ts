/**
 * Gym Planner Bot - Entry Point
 *
 * A Telegram bot for managing workout and meal plans with daily notifications.
 * Now with AI-powered features using Google Gemini!
 */

import "dotenv/config";
import { createBot, startBotPolling } from "./bot/index.js";
import { initScheduler } from "./services/scheduler.service.js";
import { initAI } from "./services/ai.service.js";

// ============ Configuration ============

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error(
    "❌ Error: TELEGRAM_BOT_TOKEN is not set in environment variables"
  );
  console.log("\n📝 To get started:");
  console.log("1. Create a bot with @BotFather on Telegram");
  console.log("2. Copy the token and add it to your .env file");
  console.log("   TELEGRAM_BOT_TOKEN=your_token_here\n");
  process.exit(1);
}

// ============ Main ============

async function main() {
  console.log("🏋️ Gym Planner Bot (with AI) Starting...\n");

  try {
    // Initialize AI service
    const aiEnabled = initAI();
    if (aiEnabled) {
      console.log("🤖 AI features: ENABLED");
    } else {
      console.log("⚠️ AI features: DISABLED (add GEMINI_API_KEY to enable)");
    }

    // Create bot instance (BOT_TOKEN is guaranteed to be defined here due to guard above)
    const bot = createBot(BOT_TOKEN!);

    // Initialize the notification scheduler
    initScheduler(bot);

    // Start the bot
    await startBotPolling(bot);
  } catch (error) {
    console.error("❌ Failed to start bot:", error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.once("SIGINT", () => {
  console.log("\n👋 Shutting down gracefully...");
  process.exit(0);
});

process.once("SIGTERM", () => {
  console.log("\n👋 Shutting down gracefully...");
  process.exit(0);
});

// Run the bot
main();
