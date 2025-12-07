---
description: Run the Telegram bot in development mode with hot reload
---

# Run Bot Development Server

This workflow starts the Gym Planner Bot in development mode.

## Steps

// turbo

1. Navigate to the gym-planner-bot directory and run the dev server:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run dev
```

2. The bot should output:

```
🏋️ Gym Planner Bot Starting...
📅 Initializing notification scheduler...
✅ Scheduler initialized
🤖 Starting bot with long polling...
✅ Bot started as @coach_max_gym_buddy_bot
```

3. Test by messaging the bot on Telegram with `/start`

## Troubleshooting

- **"TELEGRAM_BOT_TOKEN is not set"**: Check `.env` file has the token
- **"Bot already running"**: Stop any existing process first
- **Database errors**: Delete `data/gym_planner.db` and restart
