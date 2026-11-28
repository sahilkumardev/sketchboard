import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession } from "@/features/auth/server/get-server-session"
import {
  isAllowedWorkspaceFileMimeType,
  MAX_FILES_PER_WORKSPACE_BOARD,
  MAX_WORKSPACE_FILE_BYTES,
  type UploadWorkspaceFileResponse,
  WORKSPACE_FILE_ID_SCHEMA,
} from "@/features/cloudinary/lib/constants"
import { uploadWorkspaceAssetToCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
import { BOARD_SLUG_MAX_LENGTH } from "@/features/workspace/lib/constants"
import { prisma } from "@/lib/prisma"

const ROUTE_SLUG_SCHEMA = z
  .string()
  .min(1)
  .max(BOARD_SLUG_MAX_LENGTH)
  .regex(/^[a-z0-9-]+$/)

function jsonResponse(
  body: UploadWorkspaceFileResponse,
  status: number
): NextResponse<UploadWorkspaceFileResponse> {
  return NextResponse.json(body, { status })
}

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const [session, { slug }] = await Promise.all([
    getServerSession(),
    context.params,
  ])

  if (!session) {
    return jsonResponse(
      { ok: false, code: "UNAUTHORIZED", error: "Session expired." },
      401
    )
  }

  const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug)
  if (!parsedSlug.success) {
    return jsonResponse(
      { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
      404
    )
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "Invalid multipart form payload.",
      },
      400
    )
  }

  const parsedFileId = WORKSPACE_FILE_ID_SCHEMA.safeParse(
    formData.get("fileId")
  )
  const uploadedEntry = formData.get("file")

  if (!parsedFileId.success || !(uploadedEntry instanceof File)) {
    return jsonResponse(
      { ok: false, code: "INVALID_FILE", error: "Missing or invalid file." },
      400
    )
  }

  const normalizedMimeType = uploadedEntry.type.split(";")[0]?.trim() ?? ""
  if (!isAllowedWorkspaceFileMimeType(normalizedMimeType)) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "Unsupported image format.",
      },
      415
    )
  }

  if (
    uploadedEntry.size <= 0 ||
    uploadedEntry.size > MAX_WORKSPACE_FILE_BYTES
  ) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "File must be under 5 MB.",
      },
      413
    )
  }

  const authorizedBoard = await prisma.workspace.findFirst({
    where: {
      slug: parsedSlug.data,
      deletedAt: null,
      organization: {
        members: {
          some: { userId: session.user.id },
        },
      },
    },
    select: {
      id: true,
      organizationId: true,
      _count: {
        select: { workspaceFiles: true },
      },
      workspaceFiles: {
        where: { fileId: parsedFileId.data },
        select: { fileId: true },
        take: 1,
      },
    },
  })

  if (!authorizedBoard) {
    return jsonResponse(
      { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
      404
    )
  }

  const alreadyExists = authorizedBoard.workspaceFiles.length > 0
  if (
    !alreadyExists &&
    authorizedBoard._count.workspaceFiles >= MAX_FILES_PER_WORKSPACE_BOARD
  ) {
    return jsonResponse(
      {
        ok: false,
        code: "QUOTA_EXCEEDED",
        error: `Board image limit reached (${MAX_FILES_PER_WORKSPACE_BOARD}).`,
      },
      422
    )
  }

  try {
    const fileBuffer = Buffer.from(await uploadedEntry.arrayBuffer())

    await uploadWorkspaceAssetToCloudinary({
      organizationId: authorizedBoard.organizationId,
      workspaceId: authorizedBoard.id,
      fileId: parsedFileId.data,
      buffer: fileBuffer,
    })

    await prisma.workspaceFile.upsert({
      where: {
        workspaceId_fileId: {
          workspaceId: authorizedBoard.id,
          fileId: parsedFileId.data,
        },
      },
      create: {
        workspaceId: authorizedBoard.id,
        fileId: parsedFileId.data,
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
      update: {
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
    })

    return jsonResponse(
      {
        ok: true,
        fileId: parsedFileId.data,
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
      200
    )
  } catch (error: unknown) {
    console.error("[cloudinary] workspace file upload failed", error)
    return jsonResponse(
      {
        ok: false,
        code: "UPLOAD_FAILED",
        error: "Could not upload image to Cloudinary.",
      },
      500
    )
  }
}
