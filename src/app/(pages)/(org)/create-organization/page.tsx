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
    <div>
      <header className="space-y-1.5 mb-4">
        <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
          Create organization
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Create a workspace and switch into it immediately across SketchBoard.
        </p>
      </header>
      <Separator />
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
      <BoneyardSuspense
        name="create-organization-form"
        className="mx-auto w-full max-w-md"
      >
        <CreateOrganizationContent />
      </BoneyardSuspense>
    </main>
  );
}
