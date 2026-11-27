import { randomBytes } from "node:crypto";

export function makeBoardSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);

  return `${base || "board"}-${randomBytes(4).toString("hex")}`;
}

export function buildOrgSlug(name: string, userId: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  return `${base || "workspace"}-${userId.slice(0, 6).toLowerCase()}`;
}
