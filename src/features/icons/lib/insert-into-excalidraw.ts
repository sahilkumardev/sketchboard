"use client";

import {
  CaptureUpdateAction,
  convertToExcalidrawElements,
} from "@excalidraw/excalidraw";
import type {
  BinaryFileData,
  ExcalidrawImperativeAPI,
} from "@excalidraw/excalidraw/types";

import {
  buildDeterministicIconFileId,
  type CatalogIconItem,
  type IconNodeTuple,
  serializeIconNodesToSvgDataUrl,
} from "@/icons/lib/types";

const DEFAULT_INSERTED_ICON_SIZE_PX = 64;
const CASCADE_STEP_PX = 16;
const CASCADE_CYCLE = 5;

let consecutiveInsertOffset = 0;

interface StoredHugeiconMetadata {
  id: string;
  nodes: readonly IconNodeTuple[];
}

function extractHugeiconMetadata(
  customData: unknown,
): StoredHugeiconMetadata | null {
  if (typeof customData !== "object" || customData === null) {
    return null;
  }
  const maybeHugeicon = (customData as Record<string, unknown>).hugeicon;
  if (typeof maybeHugeicon !== "object" || maybeHugeicon === null) {
    return null;
  }
  const candidate = maybeHugeicon as Record<string, unknown>;
  if (typeof candidate.id !== "string" || !Array.isArray(candidate.nodes)) {
    return null;
  }

  return {
    id: candidate.id,
    nodes: candidate.nodes as readonly IconNodeTuple[],
  };
}

function createIconBinaryFile(
  iconId: string,
  nodes: readonly IconNodeTuple[],
  hexColor: string,
): BinaryFileData {
  return {
    id: buildDeterministicIconFileId(iconId, hexColor) as BinaryFileData["id"],
    mimeType: "image/svg+xml",
    dataURL: serializeIconNodesToSvgDataUrl(
      nodes,
      hexColor,
      DEFAULT_INSERTED_ICON_SIZE_PX,
    ) as BinaryFileData["dataURL"],
    created: Date.now(),
  };
}

export function insertHugeiconIntoExcalidraw(params: {
  api: ExcalidrawImperativeAPI;
  icon: CatalogIconItem;
  hexColor: string;
}): void {
  const { api, icon, hexColor } = params;
  const binaryFile = createIconBinaryFile(icon.id, icon.nodes, hexColor);

  api.addFiles([binaryFile]);

  const appState = api.getAppState();
  const zoomValue =
    Number.isFinite(appState.zoom.value) && appState.zoom.value > 0
      ? appState.zoom.value
      : 1;

  const viewportCenterX = -appState.scrollX + appState.width / (2 * zoomValue);
  const viewportCenterY = -appState.scrollY + appState.height / (2 * zoomValue);
  const cascadeDelta =
    (consecutiveInsertOffset % CASCADE_CYCLE) * CASCADE_STEP_PX;
  consecutiveInsertOffset += 1;

  const x = Math.round(
    viewportCenterX - DEFAULT_INSERTED_ICON_SIZE_PX / 2 + cascadeDelta,
  );
  const y = Math.round(
    viewportCenterY - DEFAULT_INSERTED_ICON_SIZE_PX / 2 + cascadeDelta,
  );

  const [createdElement] = convertToExcalidrawElements([
    {
      type: "image",
      x,
      y,
      width: DEFAULT_INSERTED_ICON_SIZE_PX,
      height: DEFAULT_INSERTED_ICON_SIZE_PX,
      fileId: binaryFile.id,
      status: "saved",
    },
  ]);

  if (!createdElement) {
    return;
  }

  const elementWithMetadata = {
    ...createdElement,
    customData: {
      ...createdElement.customData,
      hugeicon: {
        id: icon.id,
        nodes: icon.nodes,
      } satisfies StoredHugeiconMetadata,
    },
  };

  api.updateScene({
    elements: [...api.getSceneElements(), elementWithMetadata],
    appState: {
      selectedElementIds: {
        [elementWithMetadata.id]: true,
      },
    },
    captureUpdate: CaptureUpdateAction.IMMEDIATELY,
  });
}

export function recolorSelectedHugeicons(params: {
  api: ExcalidrawImperativeAPI;
  hexColor: string;
}): number {
  const { api, hexColor } = params;
  const selectedIds = api.getAppState().selectedElementIds;
  const currentElements = api.getSceneElements();

  const filesToAdd: BinaryFileData[] = [];
  let recoloredCount = 0;

  const nextElements = currentElements.map((element) => {
    if (
      element.isDeleted ||
      element.type !== "image" ||
      !selectedIds[element.id]
    ) {
      return element;
    }

    const hugeicon = extractHugeiconMetadata(element.customData);
    if (!hugeicon) {
      return element;
    }

    const nextBinaryFile = createIconBinaryFile(
      hugeicon.id,
      hugeicon.nodes,
      hexColor,
    );
    if (element.fileId === nextBinaryFile.id) {
      return element;
    }

    filesToAdd.push(nextBinaryFile);
    recoloredCount += 1;

    return {
      ...element,
      fileId: nextBinaryFile.id,
      version: element.version + 1,
      versionNonce: Math.floor(Math.random() * 2_147_483_647),
      updated: Date.now(),
    };
  });

  if (recoloredCount === 0) {
    return 0;
  }

  api.addFiles(filesToAdd);
  api.updateScene({
    elements: nextElements,
    captureUpdate: CaptureUpdateAction.IMMEDIATELY,
  });

  return recoloredCount;
}
