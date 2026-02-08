import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import { readConfig } from "../config";

// 1️⃣ Read the DB connection string from your config
const config = readConfig();

// 2️⃣ Create a Postgres connection using postgres.js
const conn = postgres(config.dbUrl);

// 3️⃣ Create the Drizzle ORM instance
export const db = drizzle(conn, { schema });
