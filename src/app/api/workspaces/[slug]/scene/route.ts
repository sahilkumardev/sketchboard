import { authorize, isCrossSite, json } from "@/lib/api"
import { readScene, writeScene } from "@/lib/scene-store"
import { MAX_SCENE_BYTES, putSceneSchema } from "@/schemas/schems"

type Context = RouteContext<"/api/workspaces/[slug]/scene">

export async function GET(_request: Request, ctx: Context) {
  const { slug } = await ctx.params
  const result = await authorize(slug)

  if ("response" in result) {
    return result.response
  }

  return json(await readScene(result.workspace.id))
}

export async function PUT(request: Request, ctx: Context) {
  const { slug } = await ctx.params
  const result = await authorize(slug)

  if ("response" in result) {
    return result.response
  }

  if (isCrossSite(request)) {
    return json({ error: "forbidden" }, 403)
  }

  // A JSON content type cannot be set by a plain cross-site form.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "unsupported_media_type" }, 415)
  }

  // Check the declared size first so an oversized body is never read, then
  // check the real size, because the header can be missing or wrong.
  const declared = Number(request.headers.get("content-length"))

  if (Number.isFinite(declared) && declared > MAX_SCENE_BYTES) {
    return json({ error: "too_large" }, 413)
  }

  const text = await request.text()

  if (Buffer.byteLength(text) > MAX_SCENE_BYTES) {
    return json({ error: "too_large" }, 413)
  }

  let body: unknown

  try {
    body = JSON.parse(text)
  } catch {
    return json({ error: "invalid_json" }, 400)
  }

  const parsed = putSceneSchema.safeParse(body)

  if (!parsed.success) {
    return json({ error: "invalid_body" }, 400)
  }

  const write = await writeScene(result.workspace.id, parsed.data)

  if (write.status === "conflict") {
    return json({ error: "conflict", version: write.version }, 409)
  }

  return json({ version: write.version })
}
