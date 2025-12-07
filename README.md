# 🏋️ Gym Planner Bot

A Telegram bot for managing workout and meal plans with automated daily notifications.

## ✨ Features

- 💪 **Workout Plans** - Pre-built plans (Push/Pull/Legs, Upper/Lower, Full Body)
- 🍽 **Meal Plans** - Daily meal suggestions with macros
- 🔔 **Notifications** - Customizable daily reminders
- 📊 **Progress Tracking** - Track completed workouts
- ⚙️ **Customizable** - Change plans, times, and timezone

## 🚀 Quick Start

### 1. Create a Telegram Bot

1. Open Telegram and search for **@BotFather**
2. Send `/newbot` and follow the prompts
3. Copy the bot token you receive

### 2. Configure Environment

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your bot token
TELEGRAM_BOT_TOKEN=your_token_here
```

### 3. Install & Run

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev
```

### 4. Start Chatting!

Open Telegram, find your bot, and send `/start`!

## 📱 Bot Commands

| Command     | Description                      |
| ----------- | -------------------------------- |
| `/start`    | Start the bot or show main menu  |
| `/today`    | Show today's workout & meal plan |
| `/workout`  | View detailed workout for today  |
| `/meal`     | View today's meal plan           |
| `/done`     | Mark today's workout as complete |
| `/stats`    | View your progress stats         |
| `/settings` | Configure your preferences       |
| `/help`     | Show help message                |

## 🏋️ Available Workout Plans

### Push/Pull/Legs (6 days/week)

Best for intermediate to advanced lifters. Focuses on movement patterns.

### Upper/Lower Split (4 days/week)

Great balance of intensity and recovery. Perfect for intermediates.

### Full Body (3 days/week)

Perfect for beginners or those with limited time.

## 📁 Project Structure

```
gym-planner-bot/
├── src/
│   ├── bot/
│   │   ├── index.ts           # Bot initialization
│   │   ├── commands/          # Command handlers
│   │   └── keyboards/         # Inline keyboards
│   ├── services/
│   │   └── scheduler.service.ts # Notifications
│   ├── database/
│   │   └── index.ts           # SQLite operations
│   ├── data/
│   │   ├── workouts.ts        # Workout templates
│   │   └── meals.ts           # Meal templates
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── index.ts               # Entry point
├── data/                      # SQLite database location
├── .env                       # Environment variables
└── package.json
```

## 🔧 Development

```bash
# Run in development mode (with auto-reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Check types
npm run typecheck
```

## 🔔 Notification Schedule

- **Morning Reminder**: Configurable (default 08:00) - Daily workout & breakfast suggestion
- **Weekly Summary**: Sundays at 20:00 - Progress review

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Bot Framework**: Grammy
- **Database**: SQLite (better-sqlite3)
- **Scheduler**: node-cron
- **Validation**: Zod

## 📝 Future Improvements

- [ ] AI-powered workout generation (Gemini API)
- [ ] Progress photos tracking
- [ ] Custom workout builder
- [ ] Web dashboard for stats
- [ ] Group challenges

## 📄 License

MIT
