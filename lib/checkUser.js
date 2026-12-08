import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function checkUser() {
  const user = await currentUser();
  if (!user) return null;

  const email = user.emailAddresses?.[0]?.emailAddress || null;

  const dbUser = await db.user.upsert({
    where: { clerkUserId: user.id },
    update: {
      name: user.fullName || user.firstName || "User",
      email,
    },
    create: {
      clerkUserId: user.id,
      name: user.fullName || user.firstName || "User",
      email,
    },
  });

  return dbUser;
}
