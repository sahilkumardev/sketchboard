import { OrganizationGuard } from "@/features/organization/lib/organization-guard";

export default function OrganizationLayout({
  children,
}: LayoutProps<"/organization">) {
  return <OrganizationGuard>{children}</OrganizationGuard>;
}
