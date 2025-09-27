import { initTRPC, TRPCError } from "@trpc/server";
import { getServerSession } from "next-auth";

export async function createTRPCContext() {
  const session = await getServerSession();
  if (!session?.user) {
    throw new TRPCError(
      {code:'FORBIDDEN'}
    );
  }
  return {
    session,
  };
}

const t = initTRPC.context<typeof createTRPCContext>().create();

const { router, procedure } = t;

export const testRouter = router({
  hello: procedure.query(({ ctx }) => {
    console.log(ctx?.session);
    return {
      hello: "world",
    };
  }),
});

export type TestRouter = typeof testRouter;
