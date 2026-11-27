import { redirect } from "next/navigation";

import { getServerSession } from "@/features/auth/server/get-server-session";

export default async function WorkspaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession();

  if (!session) {
    redirect("/auth?callbackURL=%2Fworkspace");
  }

  return children;
}
