/**
 * Database connection and operations using better-sqlite3
 */

import Database, { type Database as DatabaseType } from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import type { User, NewUser } from "../types/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH =
  process.env.DATABASE_PATH ||
  path.join(__dirname, "../../data/gym_planner.db");

// Initialize database
const db: DatabaseType = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma("journal_mode = WAL");

// ============ Schema Setup ============

const initSchema = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      telegram_id INTEGER UNIQUE NOT NULL,
      username TEXT,
      first_name TEXT NOT NULL,
      timezone TEXT DEFAULT 'Asia/Bangkok',
      workout_plan TEXT DEFAULT 'push_pull_legs',
      notifications_enabled INTEGER DEFAULT 1,
      morning_reminder_time TEXT DEFAULT '08:00',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS workout_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      workout_day_id TEXT,
      completed INTEGER DEFAULT 0,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_workout_logs_user_date ON workout_logs(user_id, date);
    CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);
  `);
};

// Initialize schema on import
initSchema();

// ============ User Operations ============

export const userDb = {
  /**
   * Find user by Telegram ID
   */
  findByTelegramId(telegramId: number): User | undefined {
    const stmt = db.prepare(`
      SELECT
        id,
        telegram_id as telegramId,
        username,
        first_name as firstName,
        timezone,
        workout_plan as workoutPlan,
        notifications_enabled as notificationsEnabled,
        morning_reminder_time as morningReminderTime,
        created_at as createdAt,
        updated_at as updatedAt
      FROM users
      WHERE telegram_id = ?
    `);
    const row = stmt.get(telegramId) as User | undefined;
    if (row) {
      row.notificationsEnabled = Boolean(row.notificationsEnabled);
    }
    return row;
  },

  /**
   * Create a new user
   */
  create(user: NewUser): User {
    const stmt = db.prepare(`
      INSERT INTO users (telegram_id, username, first_name, timezone)
      VALUES (?, ?, ?, ?)
    `);
    const info = stmt.run(
      user.telegramId,
      user.username,
      user.firstName,
      user.timezone || "Asia/Bangkok"
    );
    return this.findByTelegramId(user.telegramId)!;
  },

  /**
   * Update user settings
   */
  update(telegramId: number, updates: Partial<User>): User | undefined {
    const fields: string[] = [];
    const values: unknown[] = [];

    if (updates.workoutPlan !== undefined) {
      fields.push("workout_plan = ?");
      values.push(updates.workoutPlan);
    }
    if (updates.notificationsEnabled !== undefined) {
      fields.push("notifications_enabled = ?");
      values.push(updates.notificationsEnabled ? 1 : 0);
    }
    if (updates.morningReminderTime !== undefined) {
      fields.push("morning_reminder_time = ?");
      values.push(updates.morningReminderTime);
    }
    if (updates.timezone !== undefined) {
      fields.push("timezone = ?");
      values.push(updates.timezone);
    }

    if (fields.length === 0) return this.findByTelegramId(telegramId);

    fields.push("updated_at = CURRENT_TIMESTAMP");
    values.push(telegramId);

    const stmt = db.prepare(`
      UPDATE users SET ${fields.join(", ")} WHERE telegram_id = ?
    `);
    stmt.run(...values);
    return this.findByTelegramId(telegramId);
  },

  /**
   * Get all users with notifications enabled
   */
  getActiveUsers(): User[] {
    const stmt = db.prepare(`
      SELECT
        id,
        telegram_id as telegramId,
        username,
        first_name as firstName,
        timezone,
        workout_plan as workoutPlan,
        notifications_enabled as notificationsEnabled,
        morning_reminder_time as morningReminderTime,
        created_at as createdAt,
        updated_at as updatedAt
      FROM users
      WHERE notifications_enabled = 1
    `);
    return (stmt.all() as User[]).map((row) => ({
      ...row,
      notificationsEnabled: Boolean(row.notificationsEnabled),
    }));
  },

  /**
   * Get or create user
   */
  getOrCreate(
    telegramId: number,
    username: string | null,
    firstName: string
  ): User {
    const existing = this.findByTelegramId(telegramId);
    if (existing) return existing;
    return this.create({ telegramId, username, firstName });
  },
};

// ============ Workout Log Operations ============

export const workoutLogDb = {
  /**
   * Log a workout
   */
  logWorkout(
    userId: number,
    date: string,
    workoutDayId: string | null,
    completed: boolean = false,
    notes?: string
  ) {
    // Check if log exists for this date
    const existing = db
      .prepare("SELECT id FROM workout_logs WHERE user_id = ? AND date = ?")
      .get(userId, date);

    if (existing) {
      db.prepare(
        "UPDATE workout_logs SET workout_day_id = ?, completed = ?, notes = ? WHERE user_id = ? AND date = ?"
      ).run(workoutDayId, completed ? 1 : 0, notes, userId, date);
    } else {
      db.prepare(
        "INSERT INTO workout_logs (user_id, date, workout_day_id, completed, notes) VALUES (?, ?, ?, ?, ?)"
      ).run(userId, date, workoutDayId, completed ? 1 : 0, notes);
    }
  },

  /**
   * Mark today's workout as complete
   */
  markComplete(userId: number, date: string): boolean {
    const stmt = db.prepare(
      "UPDATE workout_logs SET completed = 1 WHERE user_id = ? AND date = ?"
    );
    const result = stmt.run(userId, date);
    return result.changes > 0;
  },

  /**
   * Get workout logs for a user within a date range
   */
  getLogsForRange(userId: number, startDate: string, endDate: string) {
    const stmt = db.prepare(`
      SELECT date, workout_day_id as workoutDayId, completed, notes
      FROM workout_logs
      WHERE user_id = ? AND date >= ? AND date <= ?
      ORDER BY date DESC
    `);
    return stmt.all(userId, startDate, endDate) as Array<{
      date: string;
      workoutDayId: string | null;
      completed: boolean;
      notes: string | null;
    }>;
  },

  /**
   * Get weekly stats for a user
   */
  getWeeklyStats(userId: number): { completed: number; total: number } {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday

    const startDate = startOfWeek.toISOString().split("T")[0];
    const endDate = today.toISOString().split("T")[0];

    const stmt = db.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed
      FROM workout_logs
      WHERE user_id = ? AND date >= ? AND date <= ?
    `);
    const result = stmt.get(userId, startDate, endDate) as {
      total: number;
      completed: number;
    };
    return {
      completed: result.completed || 0,
      total: result.total || 0,
    };
  },
};

export { db };
