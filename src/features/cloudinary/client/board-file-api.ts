"use client";

import {
  type CachedBoardFile,
  convertBlobToDataUrl,
  convertDataUrlToBlob,
  isAllowedBoardFileMimeType,
  MAX_BOARD_FILE_BYTES,
  type UploadBoardFileResponse,
} from "@/cloudinary/lib/constants";

export async function uploadBoardFile(params: {
  boardId: string;
  file: CachedBoardFile;
}): Promise<UploadBoardFileResponse> {
  const blob = convertDataUrlToBlob(params.file.dataURL, params.file.mimeType);
  if (!blob) {
    return {
      ok: false,
      code: "INVALID_FILE",
      error: "Could not encode image for upload.",
    };
  }

  if (blob.size > MAX_BOARD_FILE_BYTES) {
    return {
      ok: false,
      code: "INVALID_FILE",
      error: "Image exceeds the 5 MB upload limit.",
    };
  }

  const formData = new FormData();
  formData.append("fileId", params.file.id);
  formData.append("file", blob, params.file.id);

  const response = await fetch(
    `/api/boards/${encodeURIComponent(params.boardId)}/files`,
    {
      method: "POST",
      body: formData,
    },
  );

  return (await response.json()) as UploadBoardFileResponse;
}

export async function downloadBoardFile(params: {
  boardId: string;
  fileId: string;
}): Promise<CachedBoardFile | null> {
  const response = await fetch(
    `/api/boards/${encodeURIComponent(params.boardId)}/files/${encodeURIComponent(params.fileId)}`,
  );

  if (!response.ok) {
    return null;
  }

  const rawContentType = response.headers
    .get("content-type")
    ?.split(";")[0]
    ?.trim();
  if (!rawContentType || !isAllowedBoardFileMimeType(rawContentType)) {
    return null;
  }

  const blob = await response.blob();
  const typedBlob =
    blob.type === rawContentType
      ? blob
      : new Blob([blob], { type: rawContentType });
  const dataURL = await convertBlobToDataUrl(typedBlob);

  return {
    id: params.fileId,
    mimeType: rawContentType,
    dataURL,
    created: Date.now(),
  };
}
