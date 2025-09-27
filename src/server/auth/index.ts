import { DrizzleAdapter } from "@auth/drizzle-adapter";
import {
  AuthOptions,
  getServerSession as nextAuthGetServerSession,
} from "next-auth";
import GitLabProvider from "next-auth/providers/gitlab";
import { db } from "@/server/db/db";
export const authOptions: AuthOptions = {
  adapter: DrizzleAdapter(db),
  // Configure one or more authentication providers
  providers: [
    GitLabProvider({
      clientId:
        "ebd34e1c820a3d268a49ada5dd723b0d59592eb1eb3c76885f0e9fce3a6c0b71",
      clientSecret:
        "gloas-9819165225c4ef91a7dca2b01386ef3cd9d7587dc95be9ad82d23d03ef24f861",
    }),
  ],
};

export function getServerSession() {
  return nextAuthGetServerSession(authOptions);
}
