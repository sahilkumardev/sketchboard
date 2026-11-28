import "server-only";

import { env } from "@/env.config";
import { getCloudinaryClient } from "@/features/cloudinary/server/cloudinary-client";

const CLOUDINARY_DELETE_BATCH_SIZE = 100;
const SIGNED_DOWNLOAD_TTL_SECONDS = 60;

export function buildWorkspaceCloudinaryFolderPath(params: {
  organizationId: string;
  workspaceId: string;
}): string {
  const cleanRootFolder = env.CLOUDINARY_UPLOAD_FOLDER.replace(
    /^\/+|\/+$/g,
    "",
  );
  return `${cleanRootFolder}/${params.organizationId}/${params.workspaceId}`;
}

export function buildWorkspaceCloudinaryPublicId(params: {
  organizationId: string;
  workspaceId: string;
  fileId: string;
}): string {
  const folderPath = buildWorkspaceCloudinaryFolderPath(params);
  return `${folderPath}/${params.fileId}`;
}

export async function uploadWorkspaceAssetToCloudinary(params: {
  organizationId: string;
  workspaceId: string;
  fileId: string;
  buffer: Buffer;
}): Promise<void> {
  const cloudinary = getCloudinaryClient();
  const assetFolder = buildWorkspaceCloudinaryFolderPath(params);
  const publicId = buildWorkspaceCloudinaryPublicId(params);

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

export async function downloadWorkspaceAssetFromCloudinary(params: {
  organizationId: string;
  workspaceId: string;
  fileId: string;
}): Promise<ArrayBuffer | null> {
  const cloudinary = getCloudinaryClient();
  const publicId = buildWorkspaceCloudinaryPublicId(params);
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

export async function deleteWorkspaceAssetsFromCloudinary(params: {
  organizationId: string;
  workspaceId: string;
  fileIds: readonly string[];
  removeEmptyFolder?: boolean;
}): Promise<void> {
  if (params.fileIds.length === 0) {
    return;
  }

  const cloudinary = getCloudinaryClient();
  const publicIds = params.fileIds.map((fileId) =>
    buildWorkspaceCloudinaryPublicId({
      organizationId: params.organizationId,
      workspaceId: params.workspaceId,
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
    const boardFolderPath = buildWorkspaceCloudinaryFolderPath(params);
    try {
      await cloudinary.api.delete_folder(boardFolderPath);
    } catch {
      // Ignore when folder is already absent or still contains assets.
    }
  }
}
