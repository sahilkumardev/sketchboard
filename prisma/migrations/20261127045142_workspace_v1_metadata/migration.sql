/*
  Warnings:

  - A unique constraint covering the columns `[organizationId,userId]` on the table `member` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "CanvasTheme" AS ENUM ('DOT', 'GRID', 'PLAIN', 'CHALKBOARD');

-- CreateEnum
CREATE TYPE "SketchPreset" AS ENUM ('BLANK', 'ARCHITECTURE', 'WIREFRAME', 'FLOWCHART', 'MINDMAP');

-- DropIndex
DROP INDEX "workspace_organizationId_idx";

-- AlterTable
ALTER TABLE "member" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "organization" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "scene" ALTER COLUMN "elements" SET DEFAULT '[]',
ALTER COLUMN "settings" SET DEFAULT '{}',
ALTER COLUMN "version" SET DEFAULT 1;

-- AlterTable
ALTER TABLE "workspace" ADD COLUMN     "canvasTheme" "CanvasTheme" NOT NULL DEFAULT 'DOT',
ADD COLUMN     "createdById" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "elementsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "sketchPreset" "SketchPreset" NOT NULL DEFAULT 'BLANK';

-- CreateIndex
CREATE UNIQUE INDEX "member_organizationId_userId_key" ON "member"("organizationId", "userId");

-- CreateIndex
CREATE INDEX "workspace_organizationId_deletedAt_updatedAt_idx" ON "workspace"("organizationId", "deletedAt", "updatedAt" DESC);

-- AddForeignKey
ALTER TABLE "workspace" ADD CONSTRAINT "workspace_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
