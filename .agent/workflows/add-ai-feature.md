---
description: Add AI-powered feature using Gemini API
---

# Add AI Feature with Gemini

This workflow guides you through adding AI-powered features using Google Gemini.

## Prerequisites

- Gemini API key in `.env` as `GEMINI_API_KEY`
- `@google/generative-ai` package installed

## Steps

1. **Install Gemini SDK** (if not already):

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm install @google/generative-ai
```

2. **Create/update AI service** at `src/services/ai.service.ts`:

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function generateWithAI(prompt: string): Promise<string> {
  const result = await model.generateContent(prompt);
  return result.response.text();
}
```

3. **Create Zod schema** for AI response validation:

```typescript
import { z } from "zod";

const AIWorkoutSchema = z.object({
  name: z.string(),
  exercises: z.array(
    z.object({
      name: z.string(),
      sets: z.number(),
      reps: z.string(),
    })
  ),
});
```

4. **Implement with fallback**:

```typescript
async function getAIWorkout(profile: UserProfile): Promise<Workout> {
  try {
    const response = await generateWithAI(buildPrompt(profile));
    const parsed = JSON.parse(response);
    return AIWorkoutSchema.parse(parsed);
  } catch (error) {
    console.error("AI failed, using fallback:", error);
    return getDefaultWorkout();
  }
}
```

5. **Add to bot command** to expose the AI feature

// turbo 6. **Type check**:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run typecheck
```

## Prompt Best Practices

- Be specific about output format (JSON)
- Include examples in the prompt
- Specify constraints (max exercises, calorie range, etc.)
- Add persona context ("You are a professional fitness coach...")

## Error Handling

- Always validate AI responses with Zod
- Have fallback data ready
- Log errors for debugging
- Rate limit AI calls (avoid spam)
