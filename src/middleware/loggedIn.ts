import type { CommandHandler } from "../commands";
import type { User } from "../types"; // or wherever you define User type
import { readConfig } from "../config";
import { getUserByName } from "../db/queries/users";

// Type for handlers that require a logged-in user
export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

// Middleware type
export type MiddlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

/**
 * Wrap a UserCommandHandler so it automatically fetches the logged-in user
 */
export const middlewareLoggedIn: MiddlewareLoggedIn = (handler) => {
  return async (cmdName: string, ...args: string[]) => {
    try {
      const config = readConfig();
      const currentUserName = config.currentUserName;

      if (!currentUserName) {
        throw new Error("No user is currently logged in. Please login first.");
      }

      const user = await getUserByName(currentUserName);

      if (!user) {
        throw new Error(`Current user "${currentUserName}" does not exist in the database.`);
      }

      // Call the original handler with the user object
      await handler(cmdName, user, ...args);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error("Unknown error occurred while executing command");
      }
      process.exit(1);
    }
  };
};
