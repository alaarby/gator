import type { CommandHandler } from "../commands";
import { getUsers } from "../db/queries/users";
import { readConfig } from "../config";

export const handlerUsers: CommandHandler = async (cmdName, ...args) => {
  // 1️⃣ Fetch all users from the database
  const allUsers = await getUsers();

  // 2️⃣ Get the currently logged-in user from config
  const config = readConfig();
  const currentUserName = config.currentUserName;

  // 3️⃣ Print users in the required format
  for (const user of allUsers) {
    const isCurrent = user.name === currentUserName ? " (current)" : "";
    console.log(`* ${user.name}${isCurrent}`);
  }
};
