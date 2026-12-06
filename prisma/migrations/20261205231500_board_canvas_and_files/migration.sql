-- DropForeignKey
ALTER TABLE "scene" DROP CONSTRAINT "scene_workspaceId_fkey";

-- DropForeignKey
ALTER TABLE "workspace" DROP CONSTRAINT "workspace_createdById_fkey";

-- DropForeignKey
ALTER TABLE "workspace" DROP CONSTRAINT "workspace_organizationId_fkey";

-- DropForeignKey
ALTER TABLE "workspace_file" DROP CONSTRAINT "workspace_file_workspaceId_fkey";

-- AlterTable
ALTER TABLE "board" ADD COLUMN     "canvasTheme" "CanvasTheme" NOT NULL DEFAULT 'DOT',
ADD COLUMN     "elementsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "sketchPreset" "SketchPreset" NOT NULL DEFAULT 'BLANK';

-- DropTable
DROP TABLE "scene";

-- DropTable
DROP TABLE "workspace";

-- DropTable
DROP TABLE "workspace_file";

-- CreateTable
CREATE TABLE "board_scene" (
    "boardId" TEXT NOT NULL,
    "elements" JSONB NOT NULL DEFAULT '[]',
    "settings" JSONB NOT NULL DEFAULT '{}',
    "version" INTEGER NOT NULL DEFAULT 1,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "board_scene_pkey" PRIMARY KEY ("boardId")
);

-- CreateTable
CREATE TABLE "board_file" (
    "boardId" TEXT NOT NULL,
    "fileId" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "board_file_pkey" PRIMARY KEY ("boardId","fileId")
);

-- AddForeignKey
ALTER TABLE "board_scene" ADD CONSTRAINT "board_scene_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "board_file" ADD CONSTRAINT "board_file_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "board"("id") ON DELETE CASCADE ON UPDATE CASCADE;
