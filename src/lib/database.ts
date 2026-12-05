import { env } from "@env";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/client";

declare global {
  var sketchboardPrismaClient: PrismaClient | undefined;
}

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: env.DATABASE_URL,
  });

  return new PrismaClient({ adapter });
}

export const database =
  globalThis.sketchboardPrismaClient ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalThis.sketchboardPrismaClient = database;
}
