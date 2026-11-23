import { withSerwist } from "@serwist/turbopack"
import type { NextConfig } from "next"

import "./src/env.config"

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default withSerwist(nextConfig)
