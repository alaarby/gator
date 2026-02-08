import { db } from "..";
import { feedFollows, users, feeds } from "../schema";
import { and, eq } from "drizzle-orm"; // <-- import eq

export async function createFeedFollow(userId: string, feedId: string) {
  // 1️⃣ Insert the new feed follow record
  const [result] = await db
    .insert(feedFollows)
    .values({ userId, feedId })
    .returning();

  // 2️⃣ Fetch the inserted record with user and feed names
  const [followWithNames] = await db
    .select({
      follow: feedFollows,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.id, result.id));

  return followWithNames;
}

export async function getFeedByUrl(url: string) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, url))
    .limit(1);

  return feed;
}

export async function getFeedFollowsForUser(userId: string) {
  const results = await db
    .select({
      follow: feedFollows,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId));

  return results; // Array<{ follow, userName, feedName }>
}

export async function deleteFeedFollowByUrl(userId: string, feedUrl: string) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, feedUrl))
    .limit(1);

  if (!feed) {
    throw new Error(`Feed with URL "${feedUrl}" does not exist.`);
  }

  const deletedCount = await db
    .delete(feedFollows)
    .where(
      and(
        eq(feedFollows.userId, userId),
        eq(feedFollows.feedId, feed.id)
      )
    );

  return deletedCount;
}