export function sanitizeRelativeRedirectPath(
  candidatePath: string | FormDataEntryValue | null | undefined,
  fallbackPath: string
): string {
  if (typeof candidatePath !== "string") {
    return fallbackPath
  }

  const trimmedPath = candidatePath.trim()
  if (
    !trimmedPath.startsWith("/") ||
    trimmedPath.startsWith("//") ||
    trimmedPath.startsWith("/\\")
  ) {
    return fallbackPath
  }

  try {
    const parsedUrl = new URL(trimmedPath, "http://localhost")
    if (parsedUrl.origin !== "http://localhost") {
      return fallbackPath
    }
    return `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`
  } catch {
    return fallbackPath
  }
}
