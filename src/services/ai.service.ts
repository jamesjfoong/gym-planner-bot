/**
 * Gemini AI Service
 * Provides AI-powered workout and meal generation
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import type { WorkoutDay, Exercise, Meal } from "../types/index.js";

// ============ Configuration ============

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;
let model: ReturnType<GoogleGenerativeAI["getGenerativeModel"]> | null = null;

/**
 * Initialize the Gemini AI client
 */
export function initAI(): boolean {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.trim() === "") {
    console.log("⚠️ GEMINI_API_KEY not set - AI features disabled");
    return false;
  }

  try {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 2048,
      },
    });
    console.log("🤖 Gemini AI initialized successfully");
    return true;
  } catch (error) {
    console.error("❌ Failed to initialize Gemini AI:", error);
    return false;
  }
}

/**
 * Check if AI is available
 */
export function isAIAvailable(): boolean {
  return model !== null;
}

// ============ Schemas for AI Response Validation ============

const AIExerciseSchema = z.object({
  name: z.string(),
  sets: z.number().min(1).max(10),
  reps: z.string(),
  notes: z.string().optional(),
});

const AIWorkoutSchema = z.object({
  name: z.string(),
  emoji: z.string().optional().default("💪"),
  description: z.string(),
  estimatedDuration: z.number().min(15).max(120),
  exercises: z.array(AIExerciseSchema).min(3).max(10),
});

const AIMealSchema = z.object({
  name: z.string(),
  description: z.string(),
  calories: z.number().min(100).max(2000),
  protein: z.number().min(0).max(100),
  carbs: z.number().min(0).max(200),
  fats: z.number().min(0).max(100),
  ingredients: z.array(z.string()).min(2).max(10),
});

const AIMotivationSchema = z.object({
  message: z.string(),
  tip: z.string().optional(),
});

// ============ AI Generation Functions ============

/**
 * Generate a personalized workout using AI
 */
export async function generateAIWorkout(params: {
  goal: "strength" | "muscle" | "endurance" | "weight_loss";
  experience: "beginner" | "intermediate" | "advanced";
  focusAreas?: string[];
  duration: number; // minutes
  equipment: "full_gym" | "home" | "minimal";
}): Promise<WorkoutDay | null> {
  if (!model) return null;

  const prompt = `You are a professional fitness coach. Generate a single workout session.

User Profile:
- Goal: ${params.goal}
- Experience Level: ${params.experience}
- Target Duration: ${params.duration} minutes
- Available Equipment: ${params.equipment}
${params.focusAreas ? `- Focus Areas: ${params.focusAreas.join(", ")}` : ""}

Generate a complete workout with 5-8 exercises. Return ONLY valid JSON matching this exact structure:
{
  "name": "Workout Name",
  "emoji": "💪",
  "description": "Brief description of the workout focus",
  "estimatedDuration": ${params.duration},
  "exercises": [
    {
      "name": "Exercise Name",
      "sets": 3,
      "reps": "8-12",
      "notes": "Optional form tip"
    }
  ]
}

Important:
- Include warm-up and cool-down exercises
- Adjust intensity for ${params.experience} level
- Keep exercises appropriate for ${params.equipment} setup
- Return ONLY the JSON, no markdown or explanations`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Extract JSON from response (handle potential markdown wrapping)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("AI response did not contain valid JSON");
      return null;
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const validated = AIWorkoutSchema.parse(parsed);

    return {
      id: `ai_${Date.now()}`,
      name: validated.name,
      emoji: validated.emoji || "💪",
      description: validated.description,
      estimatedDuration: validated.estimatedDuration,
      exercises: validated.exercises as Exercise[],
    };
  } catch (error) {
    console.error("AI workout generation failed:", error);
    return null;
  }
}

/**
 * Generate a personalized meal suggestion using AI
 */
export async function generateAIMeal(params: {
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  targetCalories: number;
  dietaryRestrictions?: string[];
  goal: "bulk" | "cut" | "maintain";
}): Promise<Meal | null> {
  if (!model) return null;

  const prompt = `You are a sports nutritionist. Generate a meal suggestion.

Meal Requirements:
- Type: ${params.mealType}
- Target Calories: ${params.targetCalories}
- Goal: ${
    params.goal === "bulk"
      ? "Build muscle (high protein)"
      : params.goal === "cut"
      ? "Fat loss (high protein, lower carbs)"
      : "Maintain weight (balanced)"
  }
${
  params.dietaryRestrictions?.length
    ? `- Dietary Restrictions: ${params.dietaryRestrictions.join(", ")}`
    : ""
}

Generate a delicious, healthy meal. Return ONLY valid JSON matching this exact structure:
{
  "name": "🍽 Meal Name",
  "description": "Brief appetizing description",
  "calories": 450,
  "protein": 35,
  "carbs": 40,
  "fats": 15,
  "ingredients": ["ingredient 1", "ingredient 2", "..."]
}

Important:
- Make it practical and easy to prepare
- Include specific quantities in ingredients
- Ensure macros roughly match the target calories
- Return ONLY the JSON, no markdown or explanations`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("AI response did not contain valid JSON");
      return null;
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const validated = AIMealSchema.parse(parsed);

    return validated as Meal;
  } catch (error) {
    console.error("AI meal generation failed:", error);
    return null;
  }
}

/**
 * Generate a motivational message using AI
 */
export async function generateMotivation(context: {
  userName: string;
  workoutsThisWeek: number;
  streak: number;
  justCompleted?: boolean;
}): Promise<{ message: string; tip?: string } | null> {
  if (!model) return null;

  const prompt = `You are Coach Max, an enthusiastic and supportive fitness coach. Generate a short motivational message.

User Context:
- Name: ${context.userName}
- Workouts this week: ${context.workoutsThisWeek}
- Current streak: ${context.streak} days
- Just completed a workout: ${context.justCompleted ? "Yes" : "No"}

Generate an encouraging message. Return ONLY valid JSON:
{
  "message": "Your motivational message here (2-3 sentences max)",
  "tip": "Optional quick fitness tip"
}

Style:
- Be enthusiastic but not cheesy
- Use emojis sparingly (1-2)
- Personalize with their name
- If they just completed a workout, celebrate!
- Return ONLY the JSON, no markdown`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]);
    return AIMotivationSchema.parse(parsed);
  } catch (error) {
    console.error("AI motivation generation failed:", error);
    return null;
  }
}

/**
 * Answer a fitness-related question using AI
 */
export async function askCoachMax(
  question: string,
  userName: string
): Promise<string | null> {
  if (!model) return null;

  const prompt = `You are Coach Max, a knowledgeable and friendly fitness coach built into a Telegram bot.

User "${userName}" asks: "${question}"

Provide a helpful, concise answer about fitness, workouts, nutrition, or recovery.

Guidelines:
- Keep response under 200 words
- Be friendly and encouraging
- Use simple language
- Include 1-2 relevant emojis
- If the question is off-topic (not fitness-related), politely redirect to fitness topics
- If you don't know something, be honest

Respond directly - no JSON, just the message text.`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("AI question answering failed:", error);
    return null;
  }
}

/**
 * Generate a weekly workout plan using AI
 */
export async function generateWeeklyPlan(params: {
  goal: "strength" | "muscle" | "endurance" | "weight_loss";
  experience: "beginner" | "intermediate" | "advanced";
  daysPerWeek: number;
  equipment: "full_gym" | "home" | "minimal";
}): Promise<string[] | null> {
  if (!model) return null;

  const prompt = `You are a professional fitness coach. Create a ${params.daysPerWeek}-day weekly workout split.

User Profile:
- Goal: ${params.goal}
- Experience: ${params.experience}
- Days per week: ${params.daysPerWeek}
- Equipment: ${params.equipment}

Return ONLY a JSON array of workout day names/focuses:
["Day 1 Focus", "Day 2 Focus", ...]

Example for 4 days: ["Upper Body Push", "Lower Body", "Upper Body Pull", "Full Body"]

Keep names concise (2-4 words each). Return ONLY the JSON array.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]);
    if (
      Array.isArray(parsed) &&
      parsed.every((item) => typeof item === "string")
    ) {
      return parsed;
    }
    return null;
  } catch (error) {
    console.error("AI weekly plan generation failed:", error);
    return null;
  }
}
