import { PrismaPg } from "@prisma/adapter-pg";

import { env } from "@/env.config";
import { PrismaClient } from "@/generated/client";

declare global {
  var sketchspacePrismaClient: PrismaClient | undefined;
}

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: env.DATABASE_URL,
  });

  return new PrismaClient({ adapter });
}

export const prisma =
  globalThis.sketchspacePrismaClient ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalThis.sketchspacePrismaClient = prisma;
}
