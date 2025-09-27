import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
const queryClient = postgres("postgresql://postgres:@127.0.0.1:5432/postgres");

export const db = drizzle(queryClient, { schema });
