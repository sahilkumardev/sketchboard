import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession } from "@/features/auth/server/get-server-session"
import { WORKSPACE_FILE_ID_SCHEMA } from "@/features/cloudinary/lib/constants"
import { downloadWorkspaceAssetFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
import { BOARD_SLUG_MAX_LENGTH } from "@/features/workspace/lib/constants"
import { prisma } from "@/lib/prisma"

const ROUTE_SLUG_SCHEMA = z
  .string()
  .min(1)
  .max(BOARD_SLUG_MAX_LENGTH)
  .regex(/^[a-z0-9-]+$/)

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string; fileId: string }> }
) {
  const [session, { slug, fileId }] = await Promise.all([
    getServerSession(),
    context.params,
  ])

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug)
  const parsedFileId = WORKSPACE_FILE_ID_SCHEMA.safeParse(fileId)
  if (!parsedSlug.success || !parsedFileId.success) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const authorizedBoard = await prisma.workspace.findFirst({
    where: {
      slug: parsedSlug.data,
      organization: {
        members: {
          some: { userId: session.user.id },
        },
      },
    },
    select: {
      id: true,
      organizationId: true,
      workspaceFiles: {
        where: { fileId: parsedFileId.data },
        select: {
          fileId: true,
          mimeType: true,
        },
        take: 1,
      },
    },
  })

  const fileRecord = authorizedBoard?.workspaceFiles[0]
  if (!authorizedBoard || !fileRecord) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  try {
    const fileBytes = await downloadWorkspaceAssetFromCloudinary({
      organizationId: authorizedBoard.organizationId,
      workspaceId: authorizedBoard.id,
      fileId: fileRecord.fileId,
    })

    if (!fileBytes) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    return new Response(fileBytes, {
      status: 200,
      headers: {
        "Content-Type": fileRecord.mimeType,
        "Cache-Control": "private, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox",
      },
    })
  } catch (error: unknown) {
    console.error("[cloudinary] workspace file download failed", error)
    return NextResponse.json(
      { error: "Could not load workspace image." },
      { status: 502 }
    )
  }
}
