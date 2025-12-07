# 🏋️ Gym Planner Bot - Project Rules

## Project Overview

This is a Telegram-based gym planner bot with:

- **Telegram Bot** (Grammy + TypeScript)
- **AI Integration** (Gemini API) - Phase 2
- **Web Dashboard** (Next.js) - Phase 3

---

## 📁 Project Structure

```
gym-planner-bot/
├── src/
│   ├── bot/              # Telegram bot logic
│   │   ├── commands/     # Command handlers (one file per command group)
│   │   └── keyboards/    # Inline keyboard definitions
│   ├── services/         # Business logic services
│   ├── database/         # SQLite database operations
│   ├── data/             # Static data (workouts, meals templates)
│   ├── types/            # TypeScript type definitions
│   └── index.ts          # Entry point
├── data/                 # SQLite database files (gitignored)
├── .agent/               # AI agent configuration
└── .context/             # Project context for AI
```

---

## 🔧 Coding Standards

### TypeScript

1. **Strict Mode**: Always use strict TypeScript (`strict: true`)
2. **Type Everything**: No implicit `any` - all functions must have typed parameters and returns
3. **Zod for Validation**: Use Zod schemas for runtime validation
4. **ESM Modules**: Use ES modules with `.js` extensions in imports

```typescript
// ✅ Good
import { userDb } from '../database/index.js';
function getUser(id: number): User | undefined { ... }

// ❌ Bad
import { userDb } from '../database';  // Missing .js
function getUser(id) { ... }  // No types
```

### File Naming

- Use `kebab-case` for files: `scheduler.service.ts`
- Use `PascalCase` for types/interfaces: `WorkoutPlan`
- Use `camelCase` for functions/variables: `getWorkoutForDay`

### Bot Commands

Each command group should be in its own file under `src/bot/commands/`:

- `start.ts` - /start, /help, onboarding
- `workout.ts` - /workout, /today, /done, /stats
- `meal.ts` - /meal, meal callbacks
- `settings.ts` - /settings, preferences

### Database Operations

- All DB operations go in `src/database/index.ts`
- Use named exports: `userDb`, `workoutLogDb`
- Return typed results, handle nulls explicitly

### Services

- One service per domain: `scheduler.service.ts`, `ai.service.ts`
- Services should be stateless when possible
- Inject dependencies (like bot instance) as parameters

---

## 🤖 AI Integration Rules (Phase 2)

### Gemini API Usage

1. **Structured Outputs**: Always request JSON responses from Gemini
2. **Validation**: Validate all AI responses with Zod schemas
3. **Fallbacks**: Always have fallback data if AI fails
4. **Rate Limiting**: Implement rate limiting for AI calls
5. **Caching**: Cache AI responses when appropriate

```typescript
// Example AI service pattern
async function generateWorkout(profile: UserProfile): Promise<WorkoutPlan> {
  try {
    const response = await gemini.generate(prompt);
    return WorkoutPlanSchema.parse(response);
  } catch (error) {
    console.error("AI generation failed, using fallback");
    return getDefaultWorkout(profile);
  }
}
```

### Prompt Engineering

- Keep prompts in separate files or constants
- Use structured prompts with clear instructions
- Always specify output format (JSON schema)
- Include examples when needed

---

## 🌐 Web Dashboard Rules (Phase 3)

### Next.js Conventions

1. Use App Router (`/app` directory)
2. Server Components by default
3. Client Components only when needed (interactivity)
4. API routes in `/app/api/`

### Styling

1. Use Tailwind CSS
2. Dark mode support required
3. Mobile-first responsive design
4. Consistent color palette from design system

### Shared Code

- Types shared between bot and web go in `/shared/types/`
- Database client can be shared
- Validation schemas should be shared

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Bot starts without errors
- [ ] /start creates new user
- [ ] /workout shows correct day's workout
- [ ] /meal shows daily meals
- [ ] /done marks workout complete
- [ ] /stats shows correct progress
- [ ] /settings allows plan changes
- [ ] Notifications send at correct time

### Future: Automated Tests

- Unit tests for services
- Integration tests for database
- E2E tests for bot commands (with mock Telegram API)

---

## 🚀 Deployment

### Development

```bash
npm run dev      # Run with hot reload
npm run typecheck # Check types
```

### Production

```bash
npm run build    # Compile TypeScript
npm start        # Run compiled code
```

### Environment Variables Required

| Variable             | Description       | Required                            |
| -------------------- | ----------------- | ----------------------------------- |
| `TELEGRAM_BOT_TOKEN` | From @BotFather   | Yes                                 |
| `DATABASE_PATH`      | SQLite file path  | No (default: ./data/gym_planner.db) |
| `GEMINI_API_KEY`     | Google AI API key | Phase 2                             |

---

## 📝 Commit Message Format

```
type(scope): description

Examples:
feat(bot): add /stats command with progress bar
fix(db): handle null workout day for rest days
refactor(services): extract AI prompts to constants
docs: update README with setup instructions
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`

---

## 🔒 Security Rules

1. **Never commit `.env`** - It's gitignored
2. **Validate all user input** - Telegram IDs, command arguments
3. **Sanitize AI outputs** - Don't trust AI responses
4. **Rate limit commands** - Prevent spam/abuse
5. **Log errors, not secrets** - Never log tokens or keys
