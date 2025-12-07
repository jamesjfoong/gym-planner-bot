/**
 * Type definitions for Gym Planner Bot
 */

import { z } from "zod";

// ============ User Types ============

export const UserSchema = z.object({
  id: z.number(),
  telegramId: z.number(),
  username: z.string().nullable(),
  firstName: z.string(),
  timezone: z.string().default("Asia/Bangkok"),
  workoutPlan: z.string().default("push_pull_legs"),
  notificationsEnabled: z.boolean().default(true),
  morningReminderTime: z.string().default("08:00"),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type User = z.infer<typeof UserSchema>;

export interface NewUser {
  telegramId: number;
  username: string | null;
  firstName: string;
  timezone?: string;
}

// ============ Workout Types ============

export interface Exercise {
  name: string;
  sets: number;
  reps: string; // Can be "8-12" or "12"
  restSeconds?: number; // Rest between sets (e.g., 90)
  tempo?: string; // e.g., "3-1-1" (eccentric-pause-concentric)
  notes?: string;
  formTips?: string[]; // Important form cues
  alternatives?: string[]; // Alternative exercises
}

export interface WorkoutDay {
  id: string;
  name: string;
  emoji: string;
  description: string;
  exercises: Exercise[];
  estimatedDuration: number; // in minutes
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  daysPerWeek: number;
  schedule: WorkoutDay[];
  restDay: {
    name: string;
    emoji: string;
    activities: string[];
  };
}

// ============ Meal Types ============

export interface Meal {
  name: string;
  description: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  ingredients: string[];
}

export interface DailyMeals {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
}

export interface MealPlan {
  id: string;
  name: string;
  description: string;
  dailyCalories: number;
  meals: DailyMeals[];
}

// ============ Progress Types ============

export interface WorkoutLog {
  id: number;
  odId: number;
  date: string;
  workoutDayId: string;
  completed: boolean;
  skipped: boolean; // NEW: Track skipped workouts
  skipReason?: string; // NEW: Optional reason for skipping
  notes?: string;
  createdAt: string;
}

// ============ Schedule Types ============

export interface ScheduledNotification {
  userId: number;
  type: "workout_reminder" | "meal_reminder" | "weekly_summary";
  time: string;
  enabled: boolean;
}

// ============ Bot Context Types ============

export interface SessionData {
  step?: string;
  selectedPlan?: string;
  awaitingInput?: boolean;
}
