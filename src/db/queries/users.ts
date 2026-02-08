import { db } from "..";
import { users } from "../schema";
import { eq } from "drizzle-orm";

/**
 * Inserts a new user into the database.
 * @param name - The name of the user to create.
 * @returns The inserted user record.
 */
export async function createUser(name: string) {
  // Drizzle returns an array of results even for a single insert
  const [result] = await db.insert(users).values({ name }).returning();
  return result;
}
export async function getUserByName(name: string) {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.name, name))
    .limit(1);

  return user[0]; // Drizzle returns an array of results
}

export async function deleteAllUsers() {
  await db.delete(users); // Drizzle deletes all rows in the table
}

export async function getUsers() {
  const allUsers = await db.select().from(users);
  return allUsers;
}