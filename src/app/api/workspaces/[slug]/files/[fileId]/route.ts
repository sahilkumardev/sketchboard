import { authorize, isCrossSite, json } from "@/lib/api"
import { readFile, storeFile } from "@/lib/file-store"
import {
  ALLOWED_FILE_MIME_TYPES,
  fileIdSchema,
  MAX_FILE_BYTES,
} from "@/schemas/schems"

type Context = RouteContext<"/api/workspaces/[slug]/files/[fileId]">

const allowedMimeTypes: readonly string[] = ALLOWED_FILE_MIME_TYPES

export async function GET(_request: Request, ctx: Context) {
  const { slug, fileId } = await ctx.params
  const result = await authorize(slug)

  if ("response" in result) {
    return result.response
  }

  if (!fileIdSchema.safeParse(fileId).success) {
    return json({ error: "not_found" }, 404)
  }

  const file = await readFile(result.workspace.id, fileId)

  if (!file) {
    return json({ error: "not_found" }, 404)
  }

  // The bytes come from a user, so lock down how a browser may treat them:
  // no type sniffing, no scripts even if someone opens the URL directly, and
  // download instead of display. Excalidraw reads them with fetch(), which is
  // unaffected. Images never change, so they can be cached privately.
  return new Response(file.bytes, {
    headers: {
      "Content-Type": file.mimeType,
      "Cache-Control": "private, max-age=86400",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Content-Disposition": "attachment",
    },
  })
}

export async function PUT(request: Request, ctx: Context) {
  const { slug, fileId } = await ctx.params
  const result = await authorize(slug)

  if ("response" in result) {
    return result.response
  }

  if (isCrossSite(request)) {
    return json({ error: "forbidden" }, 403)
  }

  if (!fileIdSchema.safeParse(fileId).success) {
    return json({ error: "invalid_file_id" }, 400)
  }

  const mimeType =
    request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ??
    ""

  if (!allowedMimeTypes.includes(mimeType)) {
    return json({ error: "unsupported_media_type" }, 415)
  }

  const declared = Number(request.headers.get("content-length"))

  if (Number.isFinite(declared) && declared > MAX_FILE_BYTES) {
    return json({ error: "too_large" }, 413)
  }

  const bytes = await request.arrayBuffer()

  if (bytes.byteLength === 0) {
    return json({ error: "empty" }, 400)
  }

  if (bytes.byteLength > MAX_FILE_BYTES) {
    return json({ error: "too_large" }, 413)
  }

  const stored = await storeFile({
    workspaceId: result.workspace.id,
    fileId,
    mimeType,
    bytes,
  })

  if (stored.status === "quota") {
    return json({ error: "quota_exceeded" }, 413)
  }

  return json({ status: stored.status })
}
