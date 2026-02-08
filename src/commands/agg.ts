import { db } from "../db";
import type { CommandHandler } from "../commands";
import { fetchFeed } from "../feed/fetchFeed";
import { feeds } from "../db/schema";
import { scrapeFeeds } from "../agg/scrapeFeeds";
import { sleep } from "../utils/sleep";
import { parseDuration } from "../utils/parseDuration";

function handleError(err: unknown) {
  console.error("Aggregator error:", err);
}

export const handlerAgg: CommandHandler = async (cmdName, ...args) => {
  if (args.length < 1) {
    throw new Error("Usage: agg <time_between_reqs>");
  }

  const timeBetweenRequests = parseDuration(args[0]);

  console.log(
    `Collecting feeds every ${args[0]}`
  );

  // Run immediately once
  scrapeFeeds().catch(handleError);

  // Then run on an interval
  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, timeBetweenRequests);

  // Graceful shutdown (Ctrl+C)
  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
};

