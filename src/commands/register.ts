import { createUser, getUserByName } from "../db/queries/users";
import { setUser } from "../config";
import type { CommandHandler } from "../commands";

export const handlerRegister: CommandHandler = async (cmdName, ...args) => {
  // 1️⃣ Ensure a username was provided
  if (args.length === 0) {
    throw new Error(`${cmdName} command expects a username`);
  }

  const username = args[0];

  // 2️⃣ Check if the user already exists
  const existingUser = await getUserByName(username);
  if (existingUser) {
    throw new Error(`User "${username}" already exists`);
  }

  // 3️⃣ Create a new user in the database
  const user = await createUser(username);

  // 4️⃣ Set the current user in the config
  await setUser(username);

  // 5️⃣ Print messages
  console.log(`User "${username}" created successfully!`);
  console.log("User data:", user); // for debugging
};
