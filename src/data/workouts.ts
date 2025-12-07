/**
 * Pre-defined workout templates
 * Enhanced with detailed exercise info including rest times, tempo, form tips, and alternatives
 */

import type { WorkoutPlan, WorkoutDay } from "../types/index.js";

// ============ Individual Workout Days ============

const pushDay: WorkoutDay = {
  id: "push",
  name: "Push Day",
  emoji: "💪",
  description: "Chest, Shoulders, Triceps",
  estimatedDuration: 60,
  exercises: [
    {
      name: "Bench Press",
      sets: 4,
      reps: "8-10",
      restSeconds: 90,
      tempo: "3-1-1",
      notes: "Focus on controlled descent",
      formTips: [
        "Keep shoulders pinched back",
        "Feet flat on floor",
        "Lower to mid-chest",
      ],
      alternatives: ["Dumbbell Bench Press", "Push-Ups", "Machine Chest Press"],
    },
    {
      name: "Overhead Press",
      sets: 3,
      reps: "8-10",
      restSeconds: 90,
      tempo: "2-1-1",
      notes: "Standing or seated",
      formTips: [
        "Brace core tightly",
        "Don't arch lower back",
        "Press straight up",
      ],
      alternatives: [
        "Dumbbell Shoulder Press",
        "Arnold Press",
        "Machine Shoulder Press",
      ],
    },
    {
      name: "Incline Dumbbell Press",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "3-0-1",
      formTips: ["30-45 degree incline", "Squeeze at top"],
      alternatives: [
        "Incline Barbell Press",
        "Low Cable Flyes",
        "Incline Machine Press",
      ],
    },
    {
      name: "Lateral Raises",
      sets: 3,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-2",
      notes: "Light weight, strict form",
      formTips: [
        "Slight bend in elbows",
        "Lead with pinkies up",
        "Control the negative",
      ],
      alternatives: [
        "Cable Lateral Raises",
        "Machine Lateral Raises",
        "Leaning Lateral Raises",
      ],
    },
    {
      name: "Tricep Pushdowns",
      sets: 3,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-2",
      formTips: ["Elbows pinned to sides", "Full extension at bottom"],
      alternatives: ["Rope Pushdowns", "Overhead Cable Extension", "Dips"],
    },
    {
      name: "Overhead Tricep Extension",
      sets: 3,
      reps: "10-12",
      restSeconds: 60,
      tempo: "3-1-1",
      formTips: ["Keep elbows close to head", "Full stretch at bottom"],
      alternatives: [
        "Skull Crushers",
        "Close-Grip Bench Press",
        "Diamond Push-Ups",
      ],
    },
  ],
};

const pullDay: WorkoutDay = {
  id: "pull",
  name: "Pull Day",
  emoji: "🦾",
  description: "Back, Biceps, Rear Delts",
  estimatedDuration: 60,
  exercises: [
    {
      name: "Barbell Rows",
      sets: 4,
      reps: "8-10",
      restSeconds: 90,
      tempo: "2-1-2",
      notes: "Keep back straight",
      formTips: [
        "Hinge at hips ~45 degrees",
        "Pull to lower chest",
        "Squeeze shoulder blades",
      ],
      alternatives: ["Dumbbell Rows", "T-Bar Rows", "Machine Rows"],
    },
    {
      name: "Lat Pulldowns",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "2-1-3",
      formTips: [
        "Lean back slightly",
        "Pull to upper chest",
        "Control the stretch",
      ],
      alternatives: ["Pull-Ups", "Assisted Pull-Ups", "Straight Arm Pulldowns"],
    },
    {
      name: "Seated Cable Rows",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "2-1-2",
      formTips: [
        "Keep chest up",
        "Don't use momentum",
        "Squeeze at contraction",
      ],
      alternatives: ["Chest-Supported Rows", "Machine Rows", "Meadows Rows"],
    },
    {
      name: "Face Pulls",
      sets: 3,
      reps: "15-20",
      restSeconds: 60,
      tempo: "2-2-2",
      notes: "Great for shoulder health",
      formTips: [
        "Rope high at forehead level",
        "Externally rotate at top",
        "Hold the squeeze",
      ],
      alternatives: ["Reverse Pec Deck", "Band Pull-Aparts", "Rear Delt Flyes"],
    },
    {
      name: "Barbell Curls",
      sets: 3,
      reps: "10-12",
      restSeconds: 60,
      tempo: "2-1-2",
      formTips: ["Don't swing", "Control the negative", "Full range of motion"],
      alternatives: ["Dumbbell Curls", "EZ Bar Curls", "Cable Curls"],
    },
    {
      name: "Hammer Curls",
      sets: 3,
      reps: "10-12",
      restSeconds: 60,
      tempo: "2-1-2",
      formTips: ["Neutral grip throughout", "Alternating or together"],
      alternatives: [
        "Cross-Body Hammer Curls",
        "Rope Hammer Curls",
        "Reverse Curls",
      ],
    },
  ],
};

const legsDay: WorkoutDay = {
  id: "legs",
  name: "Leg Day",
  emoji: "🦵",
  description: "Quads, Hamstrings, Glutes, Calves",
  estimatedDuration: 70,
  exercises: [
    {
      name: "Squats",
      sets: 4,
      reps: "8-10",
      restSeconds: 120,
      tempo: "3-1-1",
      notes: "Depth below parallel",
      formTips: [
        "Knees track over toes",
        "Keep chest up",
        "Brace core throughout",
      ],
      alternatives: ["Goblet Squats", "Leg Press", "Hack Squats"],
    },
    {
      name: "Romanian Deadlifts",
      sets: 3,
      reps: "10-12",
      restSeconds: 90,
      tempo: "3-1-1",
      notes: "Feel the hamstring stretch",
      formTips: ["Soft knee bend", "Push hips back", "Bar close to legs"],
      alternatives: ["Stiff-Leg Deadlifts", "Good Mornings", "Single-Leg RDL"],
    },
    {
      name: "Leg Press",
      sets: 3,
      reps: "12-15",
      restSeconds: 90,
      tempo: "3-0-1",
      formTips: [
        "Feet shoulder width",
        "Don't lock knees at top",
        "Full range of motion",
      ],
      alternatives: [
        "Hack Squats",
        "Smith Machine Squats",
        "Bulgarian Split Squats",
      ],
    },
    {
      name: "Leg Curls",
      sets: 3,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-3",
      formTips: ["Squeeze at contraction", "Control the negative"],
      alternatives: [
        "Nordic Curls",
        "Swiss Ball Leg Curls",
        "Sliding Leg Curls",
      ],
    },
    {
      name: "Walking Lunges",
      sets: 3,
      reps: "12 each leg",
      restSeconds: 75,
      tempo: "2-0-1",
      formTips: ["Long stride", "Knee doesnt pass toes", "Keep torso upright"],
      alternatives: ["Stationary Lunges", "Reverse Lunges", "Step-Ups"],
    },
    {
      name: "Calf Raises",
      sets: 4,
      reps: "15-20",
      restSeconds: 45,
      tempo: "2-2-2",
      formTips: ["Full stretch at bottom", "Pause at top", "Slow negatives"],
      alternatives: [
        "Seated Calf Raises",
        "Single-Leg Calf Raises",
        "Donkey Calf Raises",
      ],
    },
  ],
};

const upperBodyDay: WorkoutDay = {
  id: "upper",
  name: "Upper Body",
  emoji: "💪",
  description: "Full Upper Body Workout",
  estimatedDuration: 60,
  exercises: [
    {
      name: "Bench Press",
      sets: 4,
      reps: "8-10",
      restSeconds: 90,
      tempo: "3-1-1",
      formTips: ["Grip just outside shoulders", "Drive feet into floor"],
      alternatives: ["Dumbbell Bench Press", "Machine Chest Press"],
    },
    {
      name: "Barbell Rows",
      sets: 4,
      reps: "8-10",
      restSeconds: 90,
      tempo: "2-1-2",
      formTips: ["Keep back flat", "Squeeze at top"],
      alternatives: ["Dumbbell Rows", "Cable Rows"],
    },
    {
      name: "Overhead Press",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "2-1-1",
      formTips: ["Brace core", "Lock out overhead"],
      alternatives: ["Dumbbell Press", "Machine Press"],
    },
    {
      name: "Lat Pulldowns",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "2-1-3",
      formTips: ["Wide grip", "Lean back slightly"],
      alternatives: ["Pull-Ups", "Assisted Pull-Ups"],
    },
    {
      name: "Bicep Curls",
      sets: 2,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-2",
      formTips: ["No swinging", "Full contraction"],
      alternatives: ["Hammer Curls", "Cable Curls"],
    },
    {
      name: "Tricep Extensions",
      sets: 2,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-2",
      formTips: ["Elbows stationary", "Full extension"],
      alternatives: ["Tricep Pushdowns", "Dips"],
    },
  ],
};

const lowerBodyDay: WorkoutDay = {
  id: "lower",
  name: "Lower Body",
  emoji: "🦵",
  description: "Full Lower Body Workout",
  estimatedDuration: 60,
  exercises: [
    {
      name: "Squats",
      sets: 4,
      reps: "8-10",
      restSeconds: 120,
      tempo: "3-1-1",
      formTips: ["Break at hips first", "Below parallel"],
      alternatives: ["Goblet Squats", "Leg Press"],
    },
    {
      name: "Romanian Deadlifts",
      sets: 4,
      reps: "10-12",
      restSeconds: 90,
      tempo: "3-1-1",
      formTips: ["Feel hamstring stretch", "Hinge at hips"],
      alternatives: ["Good Mornings", "Cable Pull-Through"],
    },
    {
      name: "Leg Press",
      sets: 3,
      reps: "12-15",
      restSeconds: 90,
      tempo: "3-0-1",
      formTips: ["Full range of motion", "Dont lock knees"],
      alternatives: ["Hack Squats", "Smith Machine Squats"],
    },
    {
      name: "Leg Curls",
      sets: 3,
      reps: "12-15",
      restSeconds: 60,
      tempo: "2-1-3",
      formTips: ["Slow negative", "Squeeze at top"],
      alternatives: ["Nordic Curls", "Glute Ham Raise"],
    },
    {
      name: "Calf Raises",
      sets: 4,
      reps: "15-20",
      restSeconds: 45,
      tempo: "2-2-2",
      formTips: ["Full stretch", "Pause at top"],
      alternatives: ["Seated Calf Raises", "Single-Leg Calf Raises"],
    },
  ],
};

const fullBodyDay: WorkoutDay = {
  id: "fullbody",
  name: "Full Body",
  emoji: "🏋️",
  description: "Complete Full Body Workout",
  estimatedDuration: 75,
  exercises: [
    {
      name: "Squats",
      sets: 3,
      reps: "8-10",
      restSeconds: 90,
      tempo: "3-1-1",
      formTips: ["Chest up", "Below parallel"],
      alternatives: ["Goblet Squats", "Leg Press"],
    },
    {
      name: "Bench Press",
      sets: 3,
      reps: "8-10",
      restSeconds: 90,
      tempo: "3-1-1",
      formTips: ["Control the bar", "Drive through feet"],
      alternatives: ["Dumbbell Press", "Push-Ups"],
    },
    {
      name: "Barbell Rows",
      sets: 3,
      reps: "8-10",
      restSeconds: 90,
      tempo: "2-1-2",
      formTips: ["Keep back flat", "Squeeze at top"],
      alternatives: ["Dumbbell Rows", "Cable Rows"],
    },
    {
      name: "Overhead Press",
      sets: 3,
      reps: "10-12",
      restSeconds: 75,
      tempo: "2-1-1",
      formTips: ["Brace core", "Full lockout"],
      alternatives: ["Dumbbell Press", "Pike Push-Ups"],
    },
    {
      name: "Romanian Deadlifts",
      sets: 3,
      reps: "10-12",
      restSeconds: 90,
      tempo: "3-1-1",
      formTips: ["Soft knees", "Push hips back"],
      alternatives: ["Good Mornings", "Leg Curls"],
    },
    {
      name: "Planks",
      sets: 3,
      reps: "30-60 sec",
      restSeconds: 45,
      formTips: [
        "Body in straight line",
        "Brace core tight",
        "Don't let hips sag",
      ],
      alternatives: ["Dead Bug", "Bird Dog", "Ab Wheel"],
    },
  ],
};

// ============ Workout Plans ============

export const workoutPlans: Record<string, WorkoutPlan> = {
  push_pull_legs: {
    id: "push_pull_legs",
    name: "Push/Pull/Legs",
    description:
      "6-day split focusing on movement patterns. Great for intermediate to advanced lifters.",
    daysPerWeek: 6,
    schedule: [pushDay, pullDay, legsDay, pushDay, pullDay, legsDay],
    restDay: {
      name: "Rest Day",
      emoji: "😴",
      activities: [
        "Light stretching",
        "Walk for 20-30 min",
        "Foam rolling",
        "Active recovery",
      ],
    },
  },

  upper_lower: {
    id: "upper_lower",
    name: "Upper/Lower Split",
    description:
      "4-day split alternating between upper and lower body. Great for intermediate lifters.",
    daysPerWeek: 4,
    schedule: [upperBodyDay, lowerBodyDay, upperBodyDay, lowerBodyDay],
    restDay: {
      name: "Rest Day",
      emoji: "😴",
      activities: ["Light cardio", "Stretching", "Mobility work"],
    },
  },

  full_body: {
    id: "full_body",
    name: "Full Body",
    description:
      "3-day full body program. Perfect for beginners or those with limited time.",
    daysPerWeek: 3,
    schedule: [fullBodyDay, fullBodyDay, fullBodyDay],
    restDay: {
      name: "Rest Day",
      emoji: "😴",
      activities: ["Walking", "Light stretching", "Recovery activities"],
    },
  },
};

// ============ Helper Functions ============

/**
 * Get the workout for a specific day of the week
 * @param planId - The workout plan ID
 * @param dayOfWeek - 0 = Sunday, 1 = Monday, etc.
 */
export function getWorkoutForDay(
  planId: string,
  dayOfWeek: number
): WorkoutDay | null {
  const plan = workoutPlans[planId];
  if (!plan) return null;

  // Sunday is always rest day
  if (dayOfWeek === 0) return null;

  // Map days to workout schedule (Monday = 0 in schedule)
  const scheduleIndex = (dayOfWeek - 1) % plan.schedule.length;

  // Check if this is a rest day based on days per week
  const daysFromMonday = dayOfWeek - 1;
  if (daysFromMonday >= plan.daysPerWeek) return null;

  return plan.schedule[scheduleIndex];
}

/**
 * Format tempo explanation for display
 */
export function formatTempoExplanation(tempo: string): string {
  const parts = tempo.split("-");
  if (parts.length !== 3) return tempo;
  return `${parts[0]}s down, ${parts[1]}s pause, ${parts[2]}s up`;
}

/**
 * Format a workout day for display in Telegram (enhanced version)
 */
export function formatWorkoutMessage(
  workout: WorkoutDay,
  detailed: boolean = false
): string {
  let message = `${workout.emoji} *${workout.name}*\n`;
  message += `_${workout.description}_\n`;
  message += `⏱ Est. Duration: ${workout.estimatedDuration} min\n\n`;
  message += `*Exercises:*\n`;

  workout.exercises.forEach((exercise, index) => {
    message += `\n${index + 1}. *${exercise.name}* - ${exercise.sets}×${
      exercise.reps
    }`;

    if (detailed) {
      // Show rest and tempo on same line
      const details: string[] = [];
      if (exercise.restSeconds) {
        details.push(`⏱ Rest: ${exercise.restSeconds}s`);
      }
      if (exercise.tempo) {
        details.push(`🎯 Tempo: ${exercise.tempo}`);
      }
      if (details.length > 0) {
        message += `\n   ${details.join(" | ")}`;
      }

      // Show form tips
      if (exercise.formTips && exercise.formTips.length > 0) {
        message += `\n   💡 ${exercise.formTips.slice(0, 2).join(", ")}`;
      }
    } else if (exercise.notes) {
      message += ` _(${exercise.notes})_`;
    }
  });

  return message;
}

/**
 * Format a rest day message
 */
export function formatRestDayMessage(plan: WorkoutPlan): string {
  let message = `${plan.restDay.emoji} *${plan.restDay.name}*\n\n`;
  message += `Today is your recovery day! Here are some suggestions:\n\n`;

  plan.restDay.activities.forEach((activity) => {
    message += `• ${activity}\n`;
  });

  message += `\n💡 _Rest is when your muscles grow!_`;
  return message;
}

/**
 * Get alternatives for a specific exercise
 */
export function getExerciseAlternatives(
  workout: WorkoutDay,
  exerciseName: string
): string[] {
  const exercise = workout.exercises.find(
    (e) => e.name.toLowerCase() === exerciseName.toLowerCase()
  );
  return exercise?.alternatives || [];
}
