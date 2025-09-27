// "use client";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { db } from "@/server/db/db";
import { eq } from "drizzle-orm";
import { getServerSession } from "@/server/auth";
import { redirect } from "next/navigation";
// import { useState } from "react";

function delay() {
  return new Promise((resolve) => {
    setTimeout(resolve, 5000);
  });
}

export default async function Dashboard() {
  console.log("------");
  // const users = await db.query.Users.findMany();
  const handleSubmit = async (form: FormData) => {
    "use server";
    console.log("----------->", form.get("name"));
  };

  return (
    <div className="h-screen flex justify-center items-center">Dashboard</div>
  );
}
