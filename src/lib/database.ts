import { env } from "@env";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/client";
import { IS_PRODUCTION } from "@/utils/app-constants";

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

if (!IS_PRODUCTION) {
  globalThis.sketchboardPrismaClient = database;
}
