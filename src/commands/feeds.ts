import type { CommandHandler } from "../commands";
import { getAllFeeds } from "../db/queries/feeds";
import { printFeed } from "../helpers/printFeed";

export const handlerFeeds: CommandHandler = async (cmdName, ...args) => {
  try {
    const allFeeds = await getAllFeeds();

    allFeeds.forEach(({ feed, user }) => {
      printFeed(feed, user);
    });

    if (allFeeds.length === 0) {
      console.log("No feeds found in the database.");
      return;
    }

    console.log("All feeds in the database:\n");
    for (const { feed, user } of allFeeds) {
      printFeed(feed, user);
      console.log("------------------------");
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error running command "feeds": ${error.message}`);
    } else {
      console.error("Unknown error occurred while fetching feeds");
    }
    process.exit(1);
  }
};
