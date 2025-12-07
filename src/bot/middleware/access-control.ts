/**
 * Access Control Middleware
 * Restricts bot access to whitelisted users only
 */

import type { Context, NextFunction } from "grammy";

/**
 * Get list of allowed user IDs from environment
 */
function getAllowedUserIds(): number[] {
  const envValue = process.env.ALLOWED_USER_IDS;
  if (!envValue || envValue.trim() === "") {
    return []; // Empty means allow all (development mode)
  }

  return envValue
    .split(",")
    .map((id) => parseInt(id.trim(), 10))
    .filter((id) => !isNaN(id));
}

/**
 * Check if a user is authorized to use the bot
 */
export function isUserAuthorized(userId: number): boolean {
  const allowedIds = getAllowedUserIds();

  // If no IDs configured, allow all (development mode)
  if (allowedIds.length === 0) {
    return true;
  }

  return allowedIds.includes(userId);
}

/**
 * Middleware that blocks unauthorized users
 */
export async function accessControlMiddleware(
  ctx: Context,
  next: NextFunction
): Promise<void> {
  const userId = ctx.from?.id;

  if (!userId) {
    // No user ID available, skip
    return;
  }

  if (isUserAuthorized(userId)) {
    // User is authorized, continue
    await next();
  } else {
    // User is not authorized
    console.log(
      `🚫 Unauthorized access attempt from user ${userId} (@${
        ctx.from?.username || "unknown"
      })`
    );

    await ctx.reply(
      "🔒 *Access Denied*\n\n" +
        "This bot is private and only available to authorized users.\n\n" +
        `Your User ID: \`${userId}\`\n\n` +
        "_If you believe this is an error, contact the bot owner._",
      { parse_mode: "Markdown" }
    );
  }
}

/**
 * Get access control status for logging
 */
export function getAccessControlStatus(): {
  enabled: boolean;
  allowedCount: number;
} {
  const allowedIds = getAllowedUserIds();
  return {
    enabled: allowedIds.length > 0,
    allowedCount: allowedIds.length,
  };
}
