import { feeds, users } from "./db/schema"; // adjust path to your schema.ts

// Infer types from Drizzle table definitions
export type Feed = typeof feeds.$inferSelect;
export type User = typeof users.$inferSelect;
