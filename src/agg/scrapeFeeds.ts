// src/aggregator/scrapeFeeds.ts
import { fetchFeed } from "../feed/fetchFeed";
import { getNextFeedToFetch } from "../db/queries/feeds";
import { markFeedFetched } from "../db/queries/feeds";
import { createPost } from "../db/queries/posts";
import { parsePublishedAt } from "../utils/parsePublishedAt";

export async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();
  if (!feed) return;

  console.log(`Fetching feed: ${feed.name}`);

  const rss = await fetchFeed(feed.url as string);

  await markFeedFetched(feed.id as string);

  for (const item of rss.items ?? []) {
    await createPost({
      feedId: feed.id as string,
      title: item.title ?? "Untitled",
      url: item.link ?? "",
      description: item.content ?? null,
      publishedAt: parsePublishedAt(
        item.isoDate ?? item.pubDate ?? null
      ),
    });
  }
}
