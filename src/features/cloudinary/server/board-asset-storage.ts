import "server-only";

import { env } from "@env";

import { getCloudinaryClient } from "@/cloudinary/server/cloudinary-client";

const CLOUDINARY_DELETE_BATCH_SIZE = 100;
const SIGNED_DOWNLOAD_TTL_SECONDS = 60;

export function buildBoardCloudinaryFolderPath(params: {
  organizationId: string;
  boardId: string;
}): string {
  const cleanRootFolder = env.CLOUDINARY_UPLOAD_FOLDER.replace(
    /^\/+|\/+$/g,
    "",
  );
  return `${cleanRootFolder}/${params.organizationId}/${params.boardId}`;
}

export function buildBoardCloudinaryPublicId(params: {
  organizationId: string;
  boardId: string;
  fileId: string;
}): string {
  const folderPath = buildBoardCloudinaryFolderPath(params);
  return `${folderPath}/${params.fileId}`;
}

export async function uploadBoardAssetToCloudinary(params: {
  organizationId: string;
  boardId: string;
  fileId: string;
  buffer: Buffer;
}): Promise<void> {
  const cloudinary = getCloudinaryClient();
  const assetFolder = buildBoardCloudinaryFolderPath(params);
  const publicId = buildBoardCloudinaryPublicId(params);

  await new Promise<void>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        asset_folder: assetFolder,
        display_name: params.fileId,
        resource_type: "raw",
        type: "authenticated",
        overwrite: true,
        unique_filename: false,
        use_filename: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(
            error ?? new Error("Cloudinary did not return an upload result."),
          );
          return;
        }
        resolve();
      },
    );

    uploadStream.end(params.buffer);
  });
}

export async function downloadBoardAssetFromCloudinary(params: {
  organizationId: string;
  boardId: string;
  fileId: string;
}): Promise<ArrayBuffer | null> {
  const cloudinary = getCloudinaryClient();
  const publicId = buildBoardCloudinaryPublicId(params);
  const expiresAtUnixSeconds =
    Math.floor(Date.now() / 1000) + SIGNED_DOWNLOAD_TTL_SECONDS;

  const signedDownloadUrl = cloudinary.utils.private_download_url(
    publicId,
    "",
    {
      resource_type: "raw",
      type: "authenticated",
      expires_at: expiresAtUnixSeconds,
    },
  );

  const response = await fetch(signedDownloadUrl, { cache: "no-store" });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(
      `Cloudinary asset download failed with status ${response.status}.`,
    );
  }

  return response.arrayBuffer();
}

export async function deleteBoardAssetsFromCloudinary(params: {
  organizationId: string;
  boardId: string;
  fileIds: readonly string[];
  removeEmptyFolder?: boolean;
}): Promise<void> {
  if (params.fileIds.length === 0) {
    return;
  }

  const cloudinary = getCloudinaryClient();
  const publicIds = params.fileIds.map((fileId) =>
    buildBoardCloudinaryPublicId({
      organizationId: params.organizationId,
      boardId: params.boardId,
      fileId,
    }),
  );

  for (
    let offset = 0;
    offset < publicIds.length;
    offset += CLOUDINARY_DELETE_BATCH_SIZE
  ) {
    const batch = publicIds.slice(
      offset,
      offset + CLOUDINARY_DELETE_BATCH_SIZE,
    );
    await cloudinary.api.delete_resources(batch, {
      resource_type: "raw",
      type: "authenticated",
    });
  }

  if (params.removeEmptyFolder) {
    const boardFolderPath = buildBoardCloudinaryFolderPath(params);
    try {
      await cloudinary.api.delete_folder(boardFolderPath);
    } catch {
      // Ignore when folder is already absent or still contains assets.
    }
  }
}
