// src/commands/browse.ts
import type { UserCommandHandler } from "../middleware/loggedIn";
import { getPostsForUser } from "../db/queries/posts";

export const handlerBrowse: UserCommandHandler = async (cmdName, user, ...args) => {
  try {
    // Optional limit parameter
    const limit = args.length > 0 ? parseInt(args[0], 10) : 2;

    if (isNaN(limit) || limit <= 0) {
      throw new Error("Limit must be a positive integer");
    }

    const posts = await getPostsForUser(user.id, limit);

    if (posts.length === 0) {
      console.log("No posts available for your followed feeds.");
      return;
    }

    for (const post of posts) {
      console.log(`[${post.feedName}] ${post.title}`);
      console.log(`  URL: ${post.url}`);
      if (post.description) console.log(`  Description: ${post.description}`);
      if (post.publishedAt) console.log(`  Published at: ${post.publishedAt}`);
      console.log(""); // newline for readability
    }
  } catch (err: any) {
    console.error(`Error running command "browse": ${err.message}`);
    process.exit(1);
  }
};
