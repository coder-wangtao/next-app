import { insertUserSchema } from "@/server/db/validate-schema";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";
import z, { email, ZodString } from "zod";

// const inputSchema = z.object({
//   name: z.string().max(10).min(3),
//   email: z.email(),
// });
// export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  const name = query.get("name");
  const email = query.get("email");
  const id = query.get("id");
  const result = insertUserSchema.safeParse({
    name,
    email,
    id,
  });

  if (result.success) {
    return NextResponse.json(result.data);
  } else {
    return NextResponse.json({ error: result.error });
  }
}
