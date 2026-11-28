import "server-only"

import { v2 as cloudinary } from "cloudinary"

import { env } from "@/env.config"

let isCloudinaryConfigured = false

export function getCloudinaryClient() {
  if (!isCloudinaryConfigured) {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
      secure: true,
    })
    isCloudinaryConfigured = true
  }

  return cloudinary
}
