import { delMany, get, keys, set } from "idb-keyval";
import { z } from "zod";

import {
  type CachedWorkspaceFile,
  WORKSPACE_FILE_ID_SCHEMA,
  WORKSPACE_FILE_MIME_SCHEMA,
} from "@/features/cloudinary/lib/constants";

const LOCAL_FILE_KEY_PREFIX = "sketchspace:file:v1:";

type WorkspaceFileMap = Map<string, CachedWorkspaceFile>;

const CACHED_WORKSPACE_FILE_SCHEMA = z.object({
  id: WORKSPACE_FILE_ID_SCHEMA,
  mimeType: WORKSPACE_FILE_MIME_SCHEMA,
  dataURL: z.string().startsWith("data:"),
  created: z.number().finite(),
});

function buildLocalBoardFileKey(boardId: string, fileId: string): string {
  return `${LOCAL_FILE_KEY_PREFIX}${boardId}:${fileId}`;
}

export async function readLocalBoardFile(
  boardId: string,
  fileId: string,
): Promise<CachedWorkspaceFile | null> {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = await get<unknown>(buildLocalBoardFileKey(boardId, fileId));
    const parsed = CACHED_WORKSPACE_FILE_SCHEMA.safeParse(stored);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export async function writeLocalBoardFile(
  boardId: string,
  file: CachedWorkspaceFile,
): Promise<boolean> {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    await set(buildLocalBoardFileKey(boardId, file.id), file);
    return true;
  } catch {
    return false;
  }
}

export async function readMultipleLocalBoardFiles(
  boardId: string,
  fileIds: readonly string[],
): Promise<WorkspaceFileMap> {
  const results: WorkspaceFileMap = new Map();
  if (typeof window === "undefined" || fileIds.length === 0) {
    return results;
  }

  const entries = await Promise.all(
    fileIds.map(async (fileId) => ({
      fileId,
      file: await readLocalBoardFile(boardId, fileId),
    })),
  );

  for (const entry of entries) {
    if (entry.file) {
      results.set(entry.fileId, entry.file);
    }
  }

  return results;
}

export async function deleteLocalBoardFiles(
  boardId: string,
  fileIds: readonly string[],
): Promise<void> {
  if (typeof window === "undefined" || fileIds.length === 0) {
    return;
  }

  try {
    const keys = fileIds.map((fileId) =>
      buildLocalBoardFileKey(boardId, fileId),
    );
    await delMany(keys);
  } catch {
    // Ignore cleanup failures in restricted browser storage contexts.
  }
}

export async function pruneStaleLocalBoardFiles(
  boardId: string,
  activeFileIds: ReadonlySet<string>,
): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const boardFileKeyPrefix = `${LOCAL_FILE_KEY_PREFIX}${boardId}:`;

  try {
    const allKeys = await keys();
    const staleKeys: IDBValidKey[] = [];

    for (const key of allKeys) {
      if (typeof key !== "string" || !key.startsWith(boardFileKeyPrefix)) {
        continue;
      }

      const fileId = key.slice(boardFileKeyPrefix.length);
      if (!activeFileIds.has(fileId)) {
        staleKeys.push(key);
      }
    }

    if (staleKeys.length > 0) {
      await delMany(staleKeys);
    }
  } catch {
    // Ignore cleanup failures in restricted browser storage contexts.
  }
}
