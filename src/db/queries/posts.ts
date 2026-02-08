// src/db/posts.ts
import { db } from "..";
import { posts } from "../schema";
import { feeds } from "../schema";
import { feedFollows } from "../schema";
import { desc, eq } from "drizzle-orm";

export interface CreatePostInput {
  title: string;
  url: string;
  description?: string | null;
  publishedAt?: Date | null;
  feedId: string;
}

export async function createPost(input: CreatePostInput) {
  const [post] = await db
    .insert(posts)
    .values({
      title: input.title,
      url: input.url,
      description: input.description ?? null,  // default to null if missing
      publishedAt: input.publishedAt ?? null,  // default to null if missing
      feedId: input.feedId,
    })
    .onConflictDoNothing({ target: posts.url }) // skip if URL already exists
    .returning(); // returns the inserted row

  return post ?? null; // null if duplicate prevented the insert
}

// src/db/posts.ts
export async function getPostsForUser(userId: string, limit = 2) {
  return await db
    .select({
      postId: posts.id,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      feedName: feeds.name,
    })
    .from(posts)
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .innerJoin(feedFollows, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);
}



