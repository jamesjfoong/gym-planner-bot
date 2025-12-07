# 🏋️ Gym Planner Bot - Implementation Plan

## 📋 Project Overview

A Telegram-based gym planner that helps users manage their workout routines and meal plans with automated daily notifications, AI-powered suggestions, and a web dashboard.

---

## 🎯 Core Features

### Phase 1: Foundation ✅ COMPLETE

- [x] Project setup with TypeScript
- [x] Telegram Bot integration (Grammy)
- [x] Basic command handlers (/start, /help)
- [x] SQLite database with user & workout tables
- [x] Pre-defined workout templates (Push/Pull/Legs, Upper/Lower, Full Body)
- [x] Daily workout assignment based on plan
- [x] Mark workout as complete with progress tracking
- [x] Meal plan templates with macros
- [x] Daily meal suggestions
- [x] Morning workout reminder (customizable time)
- [x] Weekly progress summary notifications
- [x] Settings (change plan, toggle notifications, timezone)

### Phase 2: AI-Powered Suggestions 🤖 (Next)

- [ ] Integrate Gemini API
- [ ] AI-generated personalized workout plans
- [ ] AI meal suggestions based on goals (bulk, cut, maintain)
- [ ] Smart workout adjustments based on progress
- [ ] Natural language chat for fitness questions
- [ ] Motivational messages generation

### Phase 3: Web Dashboard 🌐 (Upcoming)

- [ ] Next.js web application
- [ ] User authentication (Telegram OAuth)
- [ ] Visual workout calendar
- [ ] Progress charts & analytics
- [ ] Custom workout builder UI
- [ ] Meal plan customization
- [ ] Export data (CSV, PDF)

### Phase 4: Advanced Features 🚀 (Future)

- [ ] Progress photos tracking
- [ ] Integration with fitness trackers (Google Fit, Apple Health)
- [ ] Group challenges & leaderboards
- [ ] Custom exercise library
- [ ] Video exercise demonstrations
- [ ] Voice assistant integration

---

## 🛠️ Technical Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACES                               │
│  ┌─────────────────────────┐     ┌─────────────────────────────────┐ │
│  │     Telegram Bot         │     │       Next.js Web App           │ │
│  │    (Grammy + node-cron)  │     │   (React + Tailwind + Charts)  │ │
│  └───────────┬─────────────┘     └───────────────┬─────────────────┘ │
└──────────────┼───────────────────────────────────┼───────────────────┘
               │                                   │
               ▼                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         API LAYER                                     │
│  ┌──────────────────────────────────────────────────────────────────┐│
│  │                    Shared Services                                ││
│  │  • User Service        • Workout Service      • Meal Service     ││
│  │  • AI Service (Gemini) • Scheduler Service    • Stats Service    ││
│  └──────────────────────────────────────────────────────────────────┘│
└───────────────────────────────────┬──────────────────────────────────┘
                                    │
                                    ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                    │
│  ┌────────────────────┐  ┌────────────────────┐  ┌─────────────────┐ │
│  │   SQLite Database   │  │    Gemini API      │  │  External APIs  │ │
│  │  (Users, Logs, etc) │  │  (AI Generation)   │  │ (Fitness APIs)  │ │
│  └────────────────────┘  └────────────────────┘  └─────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 📦 Tech Stack

### Backend (Current)

| Component     | Technology              | Purpose                  |
| ------------- | ----------------------- | ------------------------ |
| Language      | TypeScript              | Type safety & DX         |
| Runtime       | Node.js                 | Server-side execution    |
| Bot Framework | Grammy                  | Telegram Bot API wrapper |
| Database      | SQLite + better-sqlite3 | Local data persistence   |
| Scheduler     | node-cron               | Timed notifications      |
| Validation    | Zod                     | Schema validation        |

### AI Integration (Phase 2)

| Component  | Technology         | Purpose                 |
| ---------- | ------------------ | ----------------------- |
| AI Model   | Google Gemini API  | AI-powered suggestions  |
| Prompt Eng | Structured prompts | Consistent AI responses |

### Web Dashboard (Phase 3)

| Component | Technology          | Purpose             |
| --------- | ------------------- | ------------------- |
| Framework | Next.js 14          | React framework     |
| Styling   | Tailwind CSS        | Utility-first CSS   |
| Charts    | Recharts / Chart.js | Data visualization  |
| Auth      | Telegram OAuth      | User authentication |
| API       | Next.js API Routes  | Backend endpoints   |

---

## 📁 Project Structure (Expanded)

```
gym-planner/
├── bot/                           # Telegram Bot (Current)
│   ├── src/
│   │   ├── bot/
│   │   │   ├── index.ts
│   │   │   ├── commands/
│   │   │   └── keyboards/
│   │   ├── services/
│   │   │   ├── scheduler.service.ts
│   │   │   └── ai.service.ts        # NEW: Gemini integration
│   │   ├── database/
│   │   ├── data/
│   │   ├── types/
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── web/                           # Next.js Dashboard (Phase 3)
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Landing page
│   │   │   ├── dashboard/         # Dashboard routes
│   │   │   │   ├── page.tsx       # Main dashboard
│   │   │   │   ├── workouts/      # Workout management
│   │   │   │   ├── meals/         # Meal planning
│   │   │   │   └── settings/      # User settings
│   │   │   └── api/               # API routes
│   │   ├── components/
│   │   │   ├── ui/                # UI components
│   │   │   ├── charts/            # Chart components
│   │   │   └── layout/            # Layout components
│   │   ├── lib/
│   │   │   ├── db.ts              # Shared database
│   │   │   └── ai.ts              # AI service
│   │   └── styles/
│   ├── package.json
│   └── next.config.js
│
├── shared/                        # Shared code
│   ├── types/
│   ├── schemas/
│   └── utils/
│
└── README.md
```

---

## 🔐 Environment Variables

```env
# Telegram Bot
TELEGRAM_BOT_TOKEN=your_bot_token_here

# Database
DATABASE_PATH=./data/gym_planner.db

# Timezone
DEFAULT_TIMEZONE=Asia/Bangkok

# AI (Phase 2)
GEMINI_API_KEY=your_gemini_api_key

# Web (Phase 3)
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
```

---

## 📅 Implementation Timeline

### Week 1 (Current)

- [x] Day 1-2: Bot foundation, commands, database
- [x] Day 3: Workout & meal templates
- [x] Day 4: Notifications & settings
- [ ] Day 5: Test & fix bugs

### Week 2 (AI Integration)

- [ ] Day 1: Set up Gemini API integration
- [ ] Day 2: AI workout generation prompts
- [ ] Day 3: AI meal suggestions
- [ ] Day 4: Chat interface for fitness questions
- [ ] Day 5: Testing & refinement

### Week 3-4 (Web Dashboard)

- [ ] Week 3: Next.js setup, auth, basic dashboard
- [ ] Week 4: Charts, workout builder, polish

---

## 💬 AI Integration Details (Phase 2)

### Gemini Prompts

**Workout Generation:**

```
Generate a personalized workout plan for a user with the following profile:
- Goal: {bulk/cut/maintain}
- Experience: {beginner/intermediate/advanced}
- Available days: {days per week}
- Equipment: {home/gym/minimal}
- Focus areas: {optional muscle groups}

Return a structured JSON with exercises, sets, reps, and rest times.
```

**Meal Suggestion:**

```
Suggest meals for a fitness-focused user:
- Daily calories: {target}
- Protein goal: {grams}
- Dietary restrictions: {list}
- Meal type: {breakfast/lunch/dinner/snack}

Return meal name, ingredients, macros, and simple recipe.
```

---

## 🌐 Web Dashboard Features (Phase 3)

### Pages

1. **Dashboard Home** - Weekly overview, quick stats
2. **Workout Calendar** - Visual weekly/monthly view
3. **Progress Charts** - Line charts for trends
4. **Workout Builder** - Drag-and-drop exercise builder
5. **Meal Planner** - Customizable meal plans
6. **Settings** - Profile, notifications, goals

### Charts to Include

- Weekly workout completion (bar chart)
- Monthly progress trend (line chart)
- Macro breakdown (pie chart)
- Streak calendar (heatmap)

---

## 📝 Notes

- Start with bot testing before adding AI
- Use Gemini's structured output for reliable parsing
- Web dashboard can share the same SQLite database initially
- Consider migrating to Postgres/Supabase for production

---

## 🎉 Current Status

**Phase 1: COMPLETE** ✅

Ready to test! Just add your Telegram bot token and run `npm run dev`.
