---
description: Set up the Next.js web dashboard for the Gym Planner
---

# Set Up Web Dashboard

This workflow creates the Next.js web dashboard (Phase 3).

## Prerequisites

- Bot is working
- Node.js 18+ installed

## Steps

1. **Create Next.js app** in the project root:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot
npx -y create-next-app@latest web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

2. **Install additional dependencies**:

```bash
cd web && npm install recharts better-sqlite3 zod
npm install -D @types/better-sqlite3
```

3. **Create shared database access** in `web/src/lib/db.ts`:

```typescript
import Database from "better-sqlite3";
import path from "path";

const db = new Database(path.join(process.cwd(), "../data/gym_planner.db"));
export default db;
```

4. **Create dashboard layout** at `web/src/app/dashboard/layout.tsx`

5. **Create pages**:

   - `web/src/app/page.tsx` - Landing/login
   - `web/src/app/dashboard/page.tsx` - Main dashboard
   - `web/src/app/dashboard/workouts/page.tsx` - Workout management
   - `web/src/app/dashboard/meals/page.tsx` - Meal planning

6. **Add API routes** for data access:
   - `web/src/app/api/workouts/route.ts`
   - `web/src/app/api/meals/route.ts`
   - `web/src/app/api/stats/route.ts`

// turbo 7. **Run dev server**:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot/web && npm run dev
```

## Design Guidelines

- Use dark mode as default
- Mobile-first responsive design
- Use Recharts for progress visualization
- Keep UI minimal and focused
- Match the bot's personality (Coach Max vibe)

## Authentication

For MVP, use Telegram user ID passed as query param or simple auth.
For production, implement Telegram OAuth or NextAuth.
