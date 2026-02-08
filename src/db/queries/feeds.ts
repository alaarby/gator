import { db } from "..";
import { feeds, users } from "../schema";
import { eq } from "drizzle-orm";
import { sql } from "drizzle-orm";

export interface Feed {
  id: string;
  name: string;
  url: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Creates a new feed in the database.
 * @param name - Name of the feed
 * @param url - URL of the feed
 * @param userId - ID of the user adding the feed
 * @returns The inserted feed object
 */
export async function createFeed(name: string, url: string, userId: string): Promise<Feed> {
  const [result] = await db
    .insert(feeds)
    .values({ name, url, userId })
    .returning();

  return result;
}

export async function getAllFeeds(): Promise<
  Array<{ feed: typeof feeds.$inferSelect; user: typeof users.$inferSelect }>
> {
  const results = await db
    .select({
      feed: feeds,
      user: users,
    })
    .from(feeds)
    .innerJoin(users, ({ feed, user }) => eq(feed.userId, user.id));

  return results;
}

export async function getFeedByUrl(url: string) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, url))
    .limit(1);

  return feed;
}

export async function markFeedFetched(feedId: string) {
  await db
    .update(feeds)
    .set({
      lastFetchedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(feeds.id, feedId));
}

export async function getNextFeedToFetch() {
  const result = await db.execute(
    sql`
      SELECT *
      FROM feeds
      ORDER BY last_fetched_at ASC NULLS FIRST
      LIMIT 1
    `
  );

  // drizzle execute returns rows
  return result[0] ?? null;
}