import type { UserCommandHandler } from "../middleware/loggedIn";
import { createFeed } from "../db/queries/feeds";
import { createFeedFollow } from "../db/queries/feedFollows";

export const handlerAddFeed: UserCommandHandler = async (cmdName, user, ...args) => {
  if (args.length < 2) {
    throw new Error("Usage: addfeed <name> <url>");
  }

  const [name, url] = args;

  // Create feed
  const feed = await createFeed(name, url, user.id);
  console.log(`Feed "${name}" added successfully!`);

  // Automatically follow feed
  const follow = await createFeedFollow(user.id, feed.id);
  console.log(`User "${follow.userName}" now follows feed "${follow.feedName}"`);
};

