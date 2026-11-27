import { randomBytes } from "node:crypto";

function normalizeSlugSegment(rawValue: string, maxLength: number): string {
  return rawValue
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, maxLength);
}

export function generateBoardSlug(boardName: string): string {
  const normalizedPrefix = normalizeSlugSegment(boardName, 32) || "board";
  const randomSuffix = randomBytes(4).toString("hex");
  return `${normalizedPrefix}-${randomSuffix}`;
}

export function generateOrganizationSlug(
  ownerName: string,
  userId: string,
): string {
  const normalizedPrefix = normalizeSlugSegment(ownerName, 24) || "workspace";
  const userSuffix = userId.slice(0, 6).toLowerCase();
  return `${normalizedPrefix}-${userSuffix}`;
}

export function extractNameInitials(displayName: string): string {
  const words = displayName.trim().split(/\s+/).filter(Boolean);
  const firstWord = words[0] ?? "";
  const secondWord = words[1] ?? "";

  if (secondWord) {
    return `${firstWord.charAt(0)}${secondWord.charAt(0)}`.toUpperCase();
  }

  return firstWord.slice(0, 2).toUpperCase() || "SB";
}
