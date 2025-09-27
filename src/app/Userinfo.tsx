"use client";

import { useSession } from "next-auth/react";
import { SessionProvider as NextAuthProvider } from "next-auth/react";
import type { SessionProviderProps } from "next-auth/react";

export function UserInfo() {
  const session = useSession();
  console.log(session);
  return <div>{session?.data?.user?.name ?? ""}</div>;
}

export function SessionProvider(props: SessionProviderProps) {
  return <NextAuthProvider {...props}></NextAuthProvider>;
}
