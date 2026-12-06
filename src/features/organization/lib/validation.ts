import { z } from "zod";

export const ORGANIZATION_NAME_MIN_LENGTH = 2;
export const ORGANIZATION_NAME_MAX_LENGTH = 64;
export const ORGANIZATION_SLUG_MIN_LENGTH = 2;
export const ORGANIZATION_SLUG_MAX_LENGTH = 48;

export const ORGANIZATION_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugifyOrganizationName(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, ORGANIZATION_SLUG_MAX_LENGTH)
    .replace(/-+$/g, "");
}

export const organizationNameSchema = z
  .string()
  .trim()
  .min(1, "Enter an organization name.")
  .min(
    ORGANIZATION_NAME_MIN_LENGTH,
    `Organization name must be at least ${ORGANIZATION_NAME_MIN_LENGTH} characters.`,
  )
  .max(
    ORGANIZATION_NAME_MAX_LENGTH,
    `Organization name must be ${ORGANIZATION_NAME_MAX_LENGTH} characters or fewer.`,
  )
  .refine(
    (value) => {
      const trimmed = value.trim();
      if (trimmed.length < ORGANIZATION_NAME_MIN_LENGTH) {
        return true;
      }

      const slug = slugifyOrganizationName(trimmed);
      return (
        slug.length >= ORGANIZATION_SLUG_MIN_LENGTH &&
        ORGANIZATION_SLUG_REGEX.test(slug)
      );
    },
    {
      message:
        "Include at least two letters or numbers for the workspace address.",
    },
  );

export const createOrganizationSchema = z.object({
  name: organizationNameSchema,
});

export type CreateOrganizationFormValues = z.input<
  typeof createOrganizationSchema
>;
