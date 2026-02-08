import type { CommandHandler } from "../commands";
import { deleteAllUsers } from "../db/queries/users";
import { setUser } from "../config";
export const handlerReset: CommandHandler = async () => {
  await deleteAllUsers();
  // Clear the current user
  setUser("");
  console.log("✅ All users have been deleted. Database is clean.");
};
