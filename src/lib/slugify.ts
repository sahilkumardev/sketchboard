import { randomInt } from "node:crypto"

const MIN_TEN_DIGIT_BOARD_SLUG = 1_000_000_000
const MAX_TEN_DIGIT_BOARD_SLUG_EXCLUSIVE = 10_000_000_000

function normalizeSlugSegment(rawValue: string, maxLength: number): string {
  return rawValue
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, maxLength)
}

export function generateNumericBoardSlug(): string {
  return randomInt(
    MIN_TEN_DIGIT_BOARD_SLUG,
    MAX_TEN_DIGIT_BOARD_SLUG_EXCLUSIVE
  ).toString()
}

export function generateOrganizationSlug(ownerName: string): string {
  return normalizeSlugSegment(ownerName, 32) || "workspace"
}

export function extractNameInitials(displayName: string): string {
  const words = displayName.trim().split(/\s+/).filter(Boolean)
  const firstWord = words[0] ?? ""
  const secondWord = words[1] ?? ""

  if (secondWord) {
    return `${firstWord.charAt(0)}${secondWord.charAt(0)}`.toUpperCase()
  }

  return firstWord.slice(0, 2).toUpperCase() || "SB"
}
