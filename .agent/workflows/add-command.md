---
description: Add a new bot command to the Gym Planner Bot
---

# Add New Bot Command

This workflow guides you through adding a new command to the Telegram bot.

## Steps

1. **Create or update command file** in `src/bot/commands/`:

   - For new command group: Create `src/bot/commands/{name}.ts`
   - For existing group: Add to the relevant file

2. **Command file template**:

```typescript
import { Composer } from "grammy";
import type { Context } from "grammy";
import { userDb } from "../../database/index.js";

const composer = new Composer();

composer.command("commandname", async (ctx: Context) => {
  if (!ctx.from) return;

  const user = userDb.findByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply("Please start the bot first with /start");
    return;
  }

  // Command logic here
  await ctx.reply("Response message", { parse_mode: "Markdown" });
});

export default composer;
```

3. **Register the command** in `src/bot/index.ts`:

```typescript
import newCommands from "./commands/newfile.js";
// ...
bot.use(newCommands);
```

4. **Add to command menu** in `src/bot/index.ts` under `setMyCommands`:

```typescript
{ command: 'commandname', description: 'Command description' },
```

5. **Add keyboard if needed** in `src/bot/keyboards/index.ts`

// turbo 6. **Type check**:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run typecheck
```

7. **Test the command** by restarting the bot and sending the command in Telegram

## Best Practices

- Always check `ctx.from` exists
- Verify user exists with `userDb.findByTelegramId()`
- Use Markdown formatting in replies
- Add inline keyboards for better UX
- Handle callback queries for button clicks
