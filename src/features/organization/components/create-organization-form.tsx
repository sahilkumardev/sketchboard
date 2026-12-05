"use client";

import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { cn } from "cn";
import Link from "next/link";
import * as React from "react";

import { InlineAlert } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { useCreateOrganization } from "@/organization/hooks/use-create-organization";
import {
  type CreateOrganizationFormValues,
  createOrganizationSchema,
  ORGANIZATION_NAME_MAX_LENGTH,
  ORGANIZATION_NAME_MIN_LENGTH,
  organizationNameSchema,
  slugifyOrganizationName,
} from "@/organization/lib/validation";

const DEFAULT_VALUES: CreateOrganizationFormValues = {
  name: "",
};

function hasVisibleFieldError(
  errorsCount: number,
  value: string,
  submissionAttempts: number,
): boolean {
  return errorsCount > 0 && (value.trim().length > 0 || submissionAttempts > 0);
}

export function CreateOrganizationForm() {
  const {
    mutateAsync: createOrganization,
    isCreating,
    error: mutationError,
    reset: resetMutation,
  } = useCreateOrganization();

  const nameInputId = React.useId();
  const nameHintId = React.useId();
  const nameErrorId = React.useId();
  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const [announcement, setAnnouncement] = React.useState("");

  const form = useForm({
    defaultValues: DEFAULT_VALUES,
    validationLogic: revalidateLogic({
      mode: "blur",
      modeAfterSubmission: "change",
    }),
    onSubmitInvalid: () => {
      nameInputRef.current?.focus();
    },
    onSubmit: async ({ value }) => {
      if (isCreating) {
        return;
      }

      if (mutationError) {
        resetMutation();
      }

      const parsed = createOrganizationSchema.parse(value);
      const slug = slugifyOrganizationName(parsed.name);
      setAnnouncement(`Creating ${parsed.name}…`);

      try {
        await createOrganization({
          name: parsed.name,
          slug,
        });
      } catch {
        setAnnouncement("");
      }
    },
  });

  return (
    <form
      noValidate
      aria-label="Create organization"
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <div className="space-y-3">
        <form.Field
          name="name"
          validators={{
            onDynamic: organizationNameSchema,
          }}
          listeners={{
            onChange: () => {
              if (mutationError) {
                resetMutation();
              }
            },
          }}
        >
          {(field) => {
            const isInvalid = hasVisibleFieldError(
              field.state.meta.errors.length,
              field.state.value,
              field.form.state.submissionAttempts,
            );

            return (
              <Field data-invalid={isInvalid ? "true" : undefined}>
                <FieldLabel htmlFor={nameInputId}>
                  Organization name{" "}
                  <span className="text-xs text-muted-foreground font-normal tracking-wide">
                    [Allowed {ORGANIZATION_NAME_MIN_LENGTH}-
                    {ORGANIZATION_NAME_MAX_LENGTH} characters]
                  </span>
                </FieldLabel>

                <Input
                  ref={nameInputRef}
                  id={nameInputId}
                  name={field.name}
                  type="text"
                  required
                  minLength={ORGANIZATION_NAME_MIN_LENGTH}
                  maxLength={ORGANIZATION_NAME_MAX_LENGTH}
                  autoComplete="organization"
                  enterKeyHint="done"
                  placeholder="Axis Buddy"
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                  onBlur={field.handleBlur}
                  aria-invalid={isInvalid ? "true" : "false"}
                  aria-describedby={
                    isInvalid ? `${nameHintId} ${nameErrorId}` : nameHintId
                  }
                />
                {isInvalid ? (
                  <FieldError
                    id={nameErrorId}
                    errors={field.state.meta.errors}
                  />
                ) : null}
              </Field>
            );
          }}
        </form.Field>

        <form.Subscribe selector={(state) => state.values.name}>
          {(nameValue) => {
            const derivedSlug = slugifyOrganizationName(nameValue);

            return (
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                <span>Slug :-</span>
                <span
                  className={cn(
                    "truncate font-mono",
                    derivedSlug
                      ? "text-foreground"
                      : "text-muted-foreground/75",
                  )}
                >
                  <bdi>sketchboard.app/{derivedSlug || "axis-buddy"}</bdi>
                </span>
              </p>
            );
          }}
        </form.Subscribe>
      </div>

      <output className="sr-only">{announcement}</output>

      <InlineAlert message={mutationError?.message} />

      <div className="flex flex-wrap items-center gap-2">
        <form.Subscribe selector={(state) => state.isSubmitting || isCreating}>
          {(isPending) => (
            <Button
              type="submit"
              variant="accent"
              size="default"
              loading={isPending}
              focusableWhenDisabled
            >
              {!isPending ? (
                <Icon icon={PlusSignIcon} size={18} strokeWidth={2} />
              ) : null}
              <span>
                {isPending ? "Creating organization…" : "Create organization"}
              </span>
            </Button>
          )}
        </form.Subscribe>

        <Link
          href="/organization"
          className={buttonVariants({
            variant: "ghost",
            size: "default",
            className: "text-muted-foreground hover:text-foreground",
          })}
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
