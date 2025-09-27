import { NextRequest, NextResponse } from "next/server";


export function GET({ params: { id } }: any) {
  return NextResponse.json({ id: id });
}
