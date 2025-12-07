---
description: Standard development workflow for adding features to the Gym Planner Bot
---

# Development Workflow

Complete workflow for developing new features in the Gym Planner Bot.

## Prerequisites

- Bot is configured (`.env` has token, user ID, Gemini key)
- Dependencies installed (`npm install`)

## Development Cycle

### 1. Start Dev Server

// turbo

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run dev
```

The bot runs with hot reload - changes apply automatically.

### 2. Type Check Before Committing

// turbo

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run typecheck
```

### 3. Test in Telegram

Open the bot at: https://t.me/coach_max_gym_buddy_bot

Common test commands:

- `/start` - Reset and test onboarding
- `/today` - Check workout/meal display
- `/ai` - Test AI features
- `/settings` - Test preferences

### 4. Reset Database (if needed)

// turbo

```bash
rm -f /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot/data/gym_planner.db
```

Then restart the bot to recreate with fresh schema.

## Code Patterns

### Adding a New Command

1. Create/update file in `src/bot/commands/`
2. Use Grammy `Composer` pattern
3. Register in `src/bot/index.ts`
4. Add to `setMyCommands` for menu

### Adding a Callback Handler

```typescript
composer.callbackQuery("callback_id", async (ctx) => {
  // Handle button click
  await ctx.editMessageText("Updated message");
  await ctx.answerCallbackQuery();
});
```

### Creating Inline Keyboards

```typescript
const keyboard = new InlineKeyboard()
  .text("Button 1", "callback_1")
  .text("Button 2", "callback_2")
  .row()
  .text("Back", "main_menu");
```

### Database Operations

Add new operations to `src/database/index.ts`:

```typescript
export const newDb = {
  create(data): Type { ... },
  findById(id): Type | undefined { ... },
};
```

### AI Integration

1. Add function in `src/services/ai.service.ts`
2. Define Zod schema for validation
3. Always have fallback for when AI fails

## File Structure Reference

```
src/
├── bot/
│   ├── index.ts           # Bot setup, middleware
│   ├── commands/          # Command handlers
│   │   ├── start.ts       # /start, /help
│   │   ├── workout.ts     # /workout, /today, /done
│   │   ├── meal.ts        # /meal
│   │   ├── settings.ts    # /settings
│   │   └── ai.ts          # /ai, AI features
│   ├── keyboards/         # Inline keyboards
│   └── middleware/        # Access control, etc.
├── services/
│   ├── ai.service.ts      # Gemini integration
│   └── scheduler.service.ts
├── database/
│   └── index.ts           # SQLite operations
├── data/
│   ├── workouts.ts        # Workout templates
│   └── meals.ts           # Meal templates
└── types/
    └── index.ts           # Type definitions
```

## Debugging Tips

- Check terminal for bot errors
- Use `console.log()` for debugging
- Check Telegram's response in bot error handler
- Verify callback data matches handlers
