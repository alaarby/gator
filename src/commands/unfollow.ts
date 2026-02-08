import type { UserCommandHandler } from "../middleware/loggedIn";
import { deleteFeedFollowByUrl } from "../db/queries/feedFollows";

export const handlerUnfollow: UserCommandHandler = async (cmdName, user, ...args) => {
  try {
    if (args.length < 1) {
      throw new Error("Usage: unfollow <feed_url>");
    }

    const [feedUrl] = args;

    const result = await deleteFeedFollowByUrl(user.id, feedUrl);

    if (result.length === 0) {
      console.log(`You were not following the feed with URL "${feedUrl}".`);
    } else {
      console.log(`You have unfollowed the feed with URL "${feedUrl}".`);
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error running command "unfollow": ${error.message}`);
    } else {
      console.error("Unknown error occurred while unfollowing feed");
    }
    process.exit(1);
  }
};
