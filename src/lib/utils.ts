export { cn } from "cn"

/**
 * Only same-site paths are allowed as a post-sign-in destination. Anything
 * else (full URLs, "//host", "/\host") falls back to "/", so a crafted link
 * cannot send someone to another site after they sign in.
 */
export function safeRedirectPath(value: string | string[] | undefined): string {
  const path = Array.isArray(value) ? value[0] : value

  if (
    !path ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.startsWith("/\\")
  ) {
    return "/"
  }

  return path
}
