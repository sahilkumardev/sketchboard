import { spawnSync } from "node:child_process"

import { createSerwistRoute } from "@serwist/turbopack"

// A revision tells Serwist when a precached page changed. The git commit works
// for that; if git is not available (some build environments), a random value
// makes every build refresh the offline page, which is safe.
const revision =
  (
    spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout ?? ""
  ).trim() || crypto.randomUUID()

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    additionalPrecacheEntries: [{ url: "/offline", revision }],
    swSrc: "src/app/sw.ts",
    useNativeEsbuild: true,
  })
