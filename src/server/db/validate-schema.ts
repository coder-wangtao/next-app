import z, { email } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { users } from "./schema";

export const insertUserSchema = createInsertSchema(users, {
  email: () => z.email(),
});

//获取部份字段
export const updateUserSchema = insertUserSchema.pick({ email: true });

export const queryUserSchema = createSelectSchema(users);
