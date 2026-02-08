import { defineConfig } from "drizzle-kit";
import { readConfig } from "./src/config";

const config = readConfig();

export default defineConfig({
  schema: "src/db/schema.ts", // path to your schema
  out: "drizzle",                 // folder for generated migration files
  dialect: "postgresql",
  dbCredentials: {
    url: config.dbUrl,            // read from .gatorconfig.json
  },
});
