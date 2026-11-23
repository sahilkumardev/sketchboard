// Copies Excalidraw's fonts into public/fonts so the app serves them itself.
// Runs from "postinstall", so it also runs on CI and on deploys.
import { cpSync, existsSync, mkdirSync } from "node:fs"
import { join } from "node:path"

const source = join(
  process.cwd(),
  "node_modules",
  "@excalidraw",
  "excalidraw",
  "dist",
  "prod",
  "fonts"
)
const target = join(process.cwd(), "public", "fonts")

if (!existsSync(source)) {
  console.warn(
    "[sketchspace] Excalidraw fonts were not found, skipping the copy. Run `pnpm install` after adding @excalidraw/excalidraw."
  )
  process.exit(0)
}

mkdirSync(target, { recursive: true })
cpSync(source, target, { recursive: true })
console.log("[sketchspace] Copied Excalidraw fonts to public/fonts")
