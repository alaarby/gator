import type { UserCommandHandler } from "../middleware/loggedIn";
import { getFeedFollowsForUser } from "../db/queries/feedFollows";

export const handlerFollowing: UserCommandHandler = async (cmdName, user, ...args) => {
  try {
    // Get all feed follows for this user
    const follows = await getFeedFollowsForUser(user.id);

    if (follows.length === 0) {
      console.log("You are not following any feeds yet.");
      return;
    }

    // Print feed names
    follows.forEach(f => {
      console.log(`* ${f.feedName}`);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error running command "following": ${error.message}`);
    } else {
      console.error("Unknown error occurred while fetching following feeds");
    }
    process.exit(1);
  }
};
