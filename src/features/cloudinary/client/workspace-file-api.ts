"use client"

import {
  type CachedWorkspaceFile,
  convertBlobToDataUrl,
  convertDataUrlToBlob,
  isAllowedWorkspaceFileMimeType,
  MAX_WORKSPACE_FILE_BYTES,
  type UploadWorkspaceFileResponse,
} from "@/features/cloudinary/lib/constants"

export async function uploadWorkspaceBoardFile(params: {
  boardSlug: string
  file: CachedWorkspaceFile
}): Promise<UploadWorkspaceFileResponse> {
  const blob = convertDataUrlToBlob(params.file.dataURL, params.file.mimeType)
  if (!blob) {
    return {
      ok: false,
      code: "INVALID_FILE",
      error: "Could not encode image for upload.",
    }
  }

  if (blob.size > MAX_WORKSPACE_FILE_BYTES) {
    return {
      ok: false,
      code: "INVALID_FILE",
      error: "Image exceeds the 5 MB upload limit.",
    }
  }

  const formData = new FormData()
  formData.append("fileId", params.file.id)
  formData.append("file", blob, params.file.id)

  const response = await fetch(
    `/api/workspace/${encodeURIComponent(params.boardSlug)}/files`,
    {
      method: "POST",
      body: formData,
    }
  )

  return (await response.json()) as UploadWorkspaceFileResponse
}

export async function downloadWorkspaceBoardFile(params: {
  boardSlug: string
  fileId: string
}): Promise<CachedWorkspaceFile | null> {
  const response = await fetch(
    `/api/workspace/${encodeURIComponent(params.boardSlug)}/files/${encodeURIComponent(params.fileId)}`
  )

  if (!response.ok) {
    return null
  }

  const rawContentType = response.headers
    .get("content-type")
    ?.split(";")[0]
    ?.trim()
  if (!rawContentType || !isAllowedWorkspaceFileMimeType(rawContentType)) {
    return null
  }

  const blob = await response.blob()
  const typedBlob =
    blob.type === rawContentType
      ? blob
      : new Blob([blob], { type: rawContentType })
  const dataURL = await convertBlobToDataUrl(typedBlob)

  return {
    id: params.fileId,
    mimeType: rawContentType,
    dataURL,
    created: Date.now(),
  }
}
