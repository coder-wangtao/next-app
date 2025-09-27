import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema.ts",
  dbCredentials: {
    url: "postgresql://postgres:@127.0.0.1:5432/postgres",
  },
});
