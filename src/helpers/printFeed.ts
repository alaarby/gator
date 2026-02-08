import type { Feed, User } from "../types";

/**
 * Prints feed info along with the user who added it.
 * @param feed - The feed object
 * @param user - The user who owns the feed
 */
export function printFeed(feed: Feed, user: User) {
  console.log("Feed Info:");
  console.log(`  ID: ${feed.id}`);
  console.log(`  Name: ${feed.name}`);
  console.log(`  URL: ${feed.url}`);
  console.log(`  Created At: ${feed.createdAt}`);
  console.log(`  Updated At: ${feed.updatedAt}`);
  console.log(`  Added By: ${user.name} (User ID: ${user.id})`);
}
