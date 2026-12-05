import type { Metadata } from "next";

import { requireServerSession } from "@/auth/lib/server-session";
import { BoneyardSuspense } from "@/components/boneyard";
import { Separator } from "@/components/ui/separator";
import { CreateOrganizationForm } from "@/organization/components/create-organization-form";

export const metadata: Metadata = {
  title: "Create organization",
  description: "Create a new organization workspace on SketchBoard.",
};

async function CreateOrganizationContent() {
  await requireServerSession("/create-organization");

  return (
    <div className="w-full">
      <header className="space-y-1.5">
        <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
          Create organization
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Create a workspace and switch into it immediately across SketchBoard.
        </p>
      </header>
      <Separator className="my-5" />
      <CreateOrganizationForm />
    </div>
  );
}

export default function CreateOrganizationPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-dvh w-full items-center justify-center px-6 py-10"
    >
      <div className="mx-auto w-full max-w-md">
        <BoneyardSuspense name="create-organization-form" className="w-full">
          <CreateOrganizationContent />
        </BoneyardSuspense>
      </div>
    </main>
  );
}
