import type { UserCommandHandler } from "../middleware/loggedIn";
import { getFeedByUrl } from "../db/queries/feeds";
import { createFeedFollow } from "../db/queries/feedFollows";

export const handlerFollow: UserCommandHandler = async (cmdName, user, ...args) => {
  try {
    if (args.length < 1) {
      throw new Error("Usage: follow <feed_url>");
    }

    const [feedUrl] = args;

    const feed = await getFeedByUrl(feedUrl);
    if (!feed) {
      throw new Error(`Feed with URL "${feedUrl}" does not exist.`);
    }

    // Create feed follow
    const follow = await createFeedFollow(user.id, feed.id);

    console.log(`User "${follow.userName}" now follows feed "${follow.feedName}"`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error running command "follow": ${error.message}`);
    } else {
      console.error("Unknown error occurred while following feed");
    }
    process.exit(1);
  }
};
