import { getUserByName } from "../db/queries/users";
import { setUser } from "../config";
import type { CommandHandler } from "../commands";

export const handlerLogin: CommandHandler = async (cmdName, ...args) => {
  // 1️⃣ Ensure a username was provided
  if (args.length === 0) {
    throw new Error(`${cmdName} command expects a username`);
  }

  const username = args[0];

  // 2️⃣ Check if the user exists in the database
  const user = await getUserByName(username);
  if (!user) {
    throw new Error(`User "${username}" does not exist. Please register first.`);
  }

  // 3️⃣ Set the current user in the config
  await setUser(username);

  // 4️⃣ Print confirmation
  console.log(`Logged in as "${username}"`);
};
