import { z } from "zod"

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: z.url("DATABASE_URL must be a valid PostgreSQL connection URL"),
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
  BETTER_AUTH_URL: z.url("BETTER_AUTH_URL must be a valid URL"),
  GITHUB_CLIENT_ID: z.string().min(1, "GITHUB_CLIENT_ID is required"),
  GITHUB_CLIENT_SECRET: z.string().min(1, "GITHUB_CLIENT_SECRET is required"),
  GOOGLE_CLIENT_ID: z.string().min(1, "GOOGLE_CLIENT_ID is required"),
  GOOGLE_CLIENT_SECRET: z.string().min(1, "GOOGLE_CLIENT_SECRET is required"),
  SUPABASE_URL: z.url("SUPABASE_URL must be a valid URL"),
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, "SUPABASE_SERVICE_ROLE_KEY is required"),
  SUPABASE_STORAGE_BUCKET: z.string().min(1).default("workspace-files"),
})

const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url().optional(),
})

type ServerEnv = z.infer<typeof serverSchema>
type ClientEnv = z.infer<typeof clientSchema>

export type Env = ServerEnv & ClientEnv

const isServer = typeof window === "undefined"
const skipValidation =
  process.env.SKIP_ENV_VALIDATION === "true" ||
  process.env.SKIP_ENV_VALIDATION === "1"

const clientRuntimeEnv = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
}

function validateEnv(): Env {
  if (skipValidation) {
    return {
      ...process.env,
      ...clientRuntimeEnv,
    } as unknown as Env
  }

  const clientParsed = clientSchema.safeParse(clientRuntimeEnv)
  if (!clientParsed.success) {
    throw new Error(
      `Invalid client environment variables:\n${z.prettifyError(clientParsed.error)}`
    )
  }

  if (!isServer) {
    return clientParsed.data as Env
  }

  const serverParsed = serverSchema.safeParse(process.env)
  if (!serverParsed.success) {
    throw new Error(
      `Invalid server environment variables:\n${z.prettifyError(serverParsed.error)}`
    )
  }

  return {
    ...serverParsed.data,
    ...clientParsed.data,
  }
}

const validatedEnv = validateEnv()

export const env: Env = new Proxy(validatedEnv, {
  get(target, prop, receiver) {
    if (typeof prop === "symbol") {
      return Reflect.get(target, prop, receiver)
    }

    if (
      !isServer &&
      !prop.startsWith("NEXT_PUBLIC_") &&
      prop !== "NODE_ENV" &&
      prop !== "then" &&
      prop !== "$$typeof"
    ) {
      throw new Error(
        `Attempted to access server-only environment variable "${prop}" on the client.`
      )
    }

    return Reflect.get(target, prop, receiver)
  },
})
