import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import { env } from "@/env.config"
import { prisma } from "@/lib/prisma"
import { isUniqueViolation } from "@/lib/prisma-error"
import {
  MAX_FILES_PER_WORKSPACE,
  MAX_WORKSPACE_FILE_BYTES,
} from "@/schemas/schems"

// Server only. Uses the Supabase service-role key, which bypasses every access
// rule, so it must never reach the browser and every caller must have checked
// workspace membership first (see api.ts).

let client: SupabaseClient | undefined

function bucket() {
  client ??= createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  return client.storage.from(env.SUPABASE_STORAGE_BUCKET)
}

// The workspace id is part of the path, so one workspace can never address
// another workspace's objects.
const objectPath = (workspaceId: string, fileId: string) =>
  `${workspaceId}/${fileId}`

export type StoreFileResult =
  | { status: "stored" }
  | { status: "exists" }
  | { status: "quota" }

export async function storeFile(input: {
  workspaceId: string
  fileId: string
  mimeType: string
  bytes: ArrayBuffer
}): Promise<StoreFileResult> {
  const { workspaceId, fileId, mimeType, bytes } = input
  const key = { workspaceId_fileId: { workspaceId, fileId } }

  // Images are named by content hash, so the same id is the same image: never
  // overwrite an existing one.
  const existing = await prisma.workspaceFile.findUnique({
    where: key,
    select: { fileId: true },
  })

  if (existing) {
    return { status: "exists" }
  }

  const usage = await prisma.workspaceFile.aggregate({
    where: { workspaceId },
    _count: { _all: true },
    _sum: { size: true },
  })

  if (
    usage._count._all >= MAX_FILES_PER_WORKSPACE ||
    (usage._sum.size ?? 0) + bytes.byteLength > MAX_WORKSPACE_FILE_BYTES
  ) {
    return { status: "quota" }
  }

  // Object first, row second. A crash in between leaves an unreferenced object
  // (harmless; upsert makes the retry succeed), never a row with no object.
  const { error } = await bucket().upload(
    objectPath(workspaceId, fileId),
    bytes,
    {
      contentType: mimeType,
      upsert: true,
    }
  )

  if (error) {
    throw new Error(`Could not store the image: ${error.message}`)
  }

  try {
    await prisma.workspaceFile.create({
      data: { workspaceId, fileId, mimeType, size: bytes.byteLength },
    })
  } catch (createError) {
    // Another request stored the same image at the same moment.
    if (!isUniqueViolation(createError)) {
      throw createError
    }

    return { status: "exists" }
  }

  return { status: "stored" }
}

export async function readFile(
  workspaceId: string,
  fileId: string
): Promise<{ bytes: ArrayBuffer; mimeType: string } | null> {
  const row = await prisma.workspaceFile.findUnique({
    where: { workspaceId_fileId: { workspaceId, fileId } },
    select: { mimeType: true },
  })

  if (!row) {
    return null
  }

  const { data, error } = await bucket().download(
    objectPath(workspaceId, fileId)
  )

  if (error || !data) {
    console.error("[sketchspace] Stored image could not be read", error)
    return null
  }

  return { bytes: await data.arrayBuffer(), mimeType: row.mimeType }
}

/** Removes every stored image of a workspace. Throws if storage refuses. */
export async function deleteWorkspaceFiles(workspaceId: string): Promise<void> {
  const rows = await prisma.workspaceFile.findMany({
    where: { workspaceId },
    select: { fileId: true },
  })

  if (rows.length === 0) {
    return
  }

  const { error } = await bucket().remove(
    rows.map((row) => objectPath(workspaceId, row.fileId))
  )

  if (error) {
    throw new Error(`Could not delete workspace images: ${error.message}`)
  }
}
